import os
import requests
from dotenv import load_dotenv

load_dotenv()

BITQUERY_API_KEY = os.getenv("BITQUERY_API_KEY", "")
BITQUERY_URL = "https://streaming.bitquery.io/eap"

HEADERS = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {BITQUERY_API_KEY}",
}


FOUR_MEME_BASE = "https://four.meme/meme-api/v1"
FOUR_MEME_HEADERS = {
    "accept":       "application/json",
    "content-type": "application/json",
    "origin":       "https://four.meme",
    "referer":      "https://four.meme/",
}
FOUR_MEME_IMG = "https://four.meme"


def _parse_fourmeme_token(t: dict) -> dict:
    img = t.get("img", "")
    if img and img.startswith("/"):
        img = FOUR_MEME_IMG + img
    cap = t.get("cap")
    return {
        "name":       t.get("name", "Unknown"),
        "symbol":     t.get("shortName", "?"),
        "contract":   t.get("tokenAddress", ""),
        "price_usd":  float(t.get("price", 0) or 0),
        "cap_usd":    float(cap) if cap else None,
        "volume_usd": float(t.get("hourVol", 0) or 0),
        "change_1h":  float(t.get("hourIncrease", 0) or 0),
        "img":        img,
        "tag":        t.get("tag", ""),
        "trades":     0,
    }


def get_trending_tokens(limit: int = 8) -> list[dict]:
    """Fetch HOT tokens directly from Four.meme API."""
    try:
        resp = requests.post(
            f"{FOUR_MEME_BASE}/public/token/ranking",
            json={"type": "HOT", "pageSize": limit},
            headers=FOUR_MEME_HEADERS,
            timeout=10,
        )
        tokens = resp.json().get("data", [])
        result = [_parse_fourmeme_token(t) for t in tokens]
        return result if result else [{"error": "No hot tokens from Four.meme"}]
    except Exception as e:
        return [{"error": str(e)}]


def get_token_info(symbol: str) -> dict:
    """Fetch basic info for a specific token symbol on Four.meme."""
    query = """
    {
      EVM(network: bsc) {
        DEXTradeByTokens(
          orderBy: {descendingByField: "volumeUsd"}
          limit: {count: 1}
          where: {
            Trade: {
              Dex: {
                OwnerAddress: {is: "0x5c952063c7fc8610FFDB798152D69F0B9550762b"}
              }
              Currency: {Symbol: {includesInsensitive: "%s"}}
            }
          }
        ) {
          Trade {
            Currency {
              Name
              Symbol
              SmartContract
            }
            high: maximum(of: Trade_PriceInUSD)
            low: minimum(of: Trade_PriceInUSD)
            last: maximum(of: Block_Time)
          }
          volumeUsd: sum(of: Trade_AmountInUSD)
          trades: count
        }
      }
    }
    """ % symbol

    try:
        resp = requests.post(
            BITQUERY_URL,
            json={"query": query},
            headers=HEADERS,
            timeout=10,
        )
        data = resp.json()
        tokens = data.get("data", {}).get("EVM", {}).get("DEXTradeByTokens", [])
        if not tokens:
            return {"error": f"Token '{symbol}' not found"}
        t = tokens[0]
        return {
            "name": t["Trade"]["Currency"]["Name"],
            "symbol": t["Trade"]["Currency"]["Symbol"],
            "contract": t["Trade"]["Currency"]["SmartContract"],
            "volume_usd": round(float(t["volumeUsd"]), 2),
            "trades": t["trades"],
            "high_usd": t["Trade"]["high"],
            "low_usd": t["Trade"]["low"],
            "last_activity": t["Trade"]["last"],
        }
    except Exception as e:
        return {"error": str(e)}


def get_token_mcap(address: str) -> dict:
    """
    Get real market cap for a token by contract address.
    For graduated tokens uses GeckoTerminal (real DEX price).
    For bonding curve tokens uses four.meme API.
    """
    # 1. Get token data from four.meme to check if graduated and get pair address
    try:
        resp = requests.get(
            f"{FOUR_MEME_BASE}/private/token/get/v2?address={address}",
            headers=FOUR_MEME_HEADERS,
            timeout=10,
        )
        data = resp.json().get("data", {})
        name = data.get("name", "Unknown")
        symbol = data.get("symbol", "?")
        status = data.get("status", "")
        dex_pair = data.get("dexPair", {})
        pair_address = dex_pair.get("pairAddress", "") if dex_pair else ""
        token_price = data.get("tokenPrice", {})
    except Exception as e:
        return {"error": str(e)}

    # 2. If graduated and has pair address, use GeckoTerminal for real mcap
    if pair_address:
        try:
            gt_resp = requests.get(
                f"https://api.geckoterminal.com/api/v2/networks/bsc/pools/{pair_address}",
                headers={"Accept": "application/json"},
                timeout=10,
            )
            attr = gt_resp.json().get("data", {}).get("attributes", {})
            fdv = attr.get("fdv_usd")
            mcap = attr.get("market_cap_usd") or fdv  # fdv = mcap for fixed supply
            price = attr.get("base_token_price_usd")
            volume_24h = attr.get("volume_usd", {}).get("h24")
            return {
                "name": name,
                "symbol": symbol,
                "address": address,
                "mcap_usd": float(mcap) if mcap else None,
                "price_usd": float(price) if price else None,
                "volume_24h_usd": float(volume_24h) if volume_24h else None,
                "status": "graduated",
                "source": "geckoterminal",
            }
        except Exception as e:
            return {"error": f"GeckoTerminal error: {e}"}

    # 3. Not graduated — use four.meme bonding curve mcap
    mcap = token_price.get("marketCap")
    price = token_price.get("price")
    return {
        "name": name,
        "symbol": symbol,
        "address": address,
        "mcap_usd": float(mcap) if mcap else None,
        "price_usd": float(price) if price else None,
        "volume_24h_usd": None,
        "status": status,
        "source": "fourmeme",
    }


def _fetch_mcap_geckoterminal(contracts: list[str]) -> dict[str, float]:
    """Fetch fdv_usd for multiple token addresses from GeckoTerminal in one call."""
    if not contracts:
        return {}
    try:
        addresses = ",".join(contracts)
        resp = requests.get(
            f"https://api.geckoterminal.com/api/v2/networks/bsc/tokens/multi/{addresses}",
            headers={"Accept": "application/json"},
            timeout=10,
        )
        items = resp.json().get("data", [])
        result = {}
        for item in items:
            addr = item.get("attributes", {}).get("address", "").lower()
            fdv = item.get("attributes", {}).get("fdv_usd")
            if addr and fdv:
                result[addr] = float(fdv)
        return result
    except Exception:
        return {}


def get_graduated_tokens(limit: int = 8) -> list[dict]:
    """
    Fetch graduated tokens directly from Four.meme API (type=DEX = listed on PancakeSwap).
    Enriches cap_usd with GeckoTerminal data when four.meme cap is missing.
    """
    try:
        resp = requests.post(
            f"{FOUR_MEME_BASE}/public/token/ranking",
            json={"type": "DEX", "pageSize": limit},
            headers=FOUR_MEME_HEADERS,
            timeout=10,
        )
        tokens = resp.json().get("data", [])
        result = [_parse_fourmeme_token(t) for t in tokens]

        # Find tokens missing cap_usd and enrich from GeckoTerminal
        missing = [t["contract"] for t in result if not t.get("cap_usd") and t.get("contract")]
        if missing:
            gt_caps = _fetch_mcap_geckoterminal(missing)
            for t in result:
                if not t.get("cap_usd") and t.get("contract"):
                    cap = gt_caps.get(t["contract"].lower())
                    if cap:
                        t["cap_usd"] = cap

        return result if result else [{"error": "No graduated tokens from Four.meme"}]
    except Exception as e:
        return [{"error": str(e)}]


def format_market_context(tokens: list[dict]) -> str:
    """Format trending token data into a readable string for the AI context."""
    if not tokens or "error" in tokens[0]:
        return "Live market data temporarily unavailable."

    lines = ["📊 **Live Four.meme Trending Tokens (right now on BNB Chain):**"]
    for i, t in enumerate(tokens, 1):
        mcap_str = f"${t['cap_usd']:,.0f}" if t.get("cap_usd") else "N/A"
        lines.append(
            f"{i}. **{t['symbol']}** ({t['name']}) — "
            f"MCap: {mcap_str} | Volume: ${t['volume_usd']:,.2f} | Trades: {t['trades']}"
        )
    return "\n".join(lines)
