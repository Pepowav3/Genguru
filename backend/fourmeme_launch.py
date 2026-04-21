"""
Four.meme token launch API — ported from CEO OFFICE/api/olivia-fourmeme.js
Handles: auth-nonce, auth-login, upload-image, create-token
"""
import httpx

FOUR_MEME_BASE = "https://four.meme/meme-api/v1"
HEADERS_BASE = {
    "accept":       "application/json",
    "content-type": "application/json",
    "origin":       "https://four.meme",
    "referer":      "https://four.meme/",
}

VALID_LABELS = ["Meme","AI","Defi","Games","Infra","De-Sci","Social","Depin","Charity","Others"]


async def get_nonce(address: str) -> dict:
    """Step 1 of auth — get a nonce to sign with MetaMask."""
    async with httpx.AsyncClient(timeout=10) as client:
        r = await client.post(
            f"{FOUR_MEME_BASE}/private/user/nonce/generate",
            headers=HEADERS_BASE,
            json={"accountAddress": address, "verifyType": "LOGIN", "networkCode": "BSC"},
        )
        return r.json()


async def login(address: str, signature: str) -> dict:
    """Step 2 of auth — exchange signature for accessToken."""
    async with httpx.AsyncClient(timeout=10) as client:
        r = await client.post(
            f"{FOUR_MEME_BASE}/private/user/login/dex",
            headers=HEADERS_BASE,
            json={
                "region":   "WEB",
                "langType": "EN",
                "loginIp":  "",
                "inviteCode": "",
                "verifyInfo": {
                    "address":     address,
                    "networkCode": "BSC",
                    "signature":   signature,
                    "verifyType":  "LOGIN",
                },
                "walletName": "MetaMask",
            },
        )
        return r.json()


async def upload_image_bytes(image_bytes: bytes, content_type: str, access_token: str) -> dict:
    """Upload raw image bytes to Four.meme CDN — returns the hosted URL string."""
    ext = "image.png" if "png" in content_type else "image.gif" if "gif" in content_type else "image.webp" if "webp" in content_type else "image.jpg"
    async with httpx.AsyncClient(timeout=20) as client:
        files = {"file": (ext, image_bytes, content_type)}
        r = await client.post(
            f"{FOUR_MEME_BASE}/private/token/upload",
            headers={
                "meme-web-access": access_token,
                "origin":  "https://four.meme",
                "referer": "https://four.meme/",
            },
            files=files,
        )
        return r.json()


async def upload_image(image_url: str, access_token: str) -> dict:
    """Download image from URL and upload to Four.meme (kept for compatibility)."""
    async with httpx.AsyncClient(timeout=20) as client:
        img_resp = await client.get(image_url)
        if img_resp.status_code != 200:
            return {"error": f"Could not fetch image: {img_resp.status_code}"}
        ct = img_resp.headers.get("content-type", "image/jpeg")
        return await upload_image_bytes(img_resp.content, ct, access_token)


async def _get_raised_token_config() -> dict:
    """Fetch current Four.meme config to get BNB raise params."""
    default = {"symbol": "BNB", "totalBAmount": "18", "totalAmount": "1000000000", "saleRate": "0.8", "status": "PUBLISH"}
    try:
        async with httpx.AsyncClient(timeout=8) as client:
            r = await client.get(f"{FOUR_MEME_BASE}/public/config", headers=HEADERS_BASE)
            data = r.json()
            if data.get("code") == 0 and isinstance(data.get("data"), list) and data["data"]:
                published = [c for c in data["data"] if c.get("status") == "PUBLISH"]
                lst = published or data["data"]
                bnb = next((c for c in lst if c.get("symbol") == "BNB"), None)
                return bnb or lst[0]
    except Exception:
        pass
    return default


async def create_token(
    access_token: str,
    name: str,
    symbol: str,
    description: str,
    image_url: str,
    label: str = "Meme",
    dev_buy_bnb: str = "0",
    web_url: str = "",
    twitter_url: str = "",
    telegram_url: str = "",
) -> dict:
    """Step 3 — create the token on Four.meme."""
    raised_token = await _get_raised_token_config()

    label_canonical = next(
        (l for l in VALID_LABELS if l.lower() == label.lower()), "Meme"
    )

    payload = {
        "name":        name,
        "shortName":   symbol,
        "desc":        description,
        "totalSupply": int(raised_token.get("totalAmount", 1_000_000_000)),
        "raisedAmount": float(raised_token.get("totalBAmount", 18)),
        "saleRate":    float(raised_token.get("saleRate", 0.8)),
        "reserveRate": 0,
        "imgUrl":      image_url,
        "raisedToken": raised_token,
        "launchTime":  __import__("time").time_ns() // 1_000_000,
        "funGroup":    False,
        "label":       label_canonical,
        "lpTradingFee": 0.0025,
        "preSale":     str(dev_buy_bnb),
        "clickFun":    False,
        "symbol":      raised_token.get("symbol", "BNB"),
        "dexType":     "PANCAKE_SWAP",
        "rushMode":    False,
        "onlyMPC":     False,
        "feePlan":     False,
    }
    if web_url:      payload["webUrl"]      = web_url
    if twitter_url:  payload["twitterUrl"]  = twitter_url
    if telegram_url: payload["telegramUrl"] = telegram_url

    async with httpx.AsyncClient(timeout=20) as client:
        r = await client.post(
            f"{FOUR_MEME_BASE}/private/token/create",
            headers={**HEADERS_BASE, "meme-web-access": access_token},
            json=payload,
        )
        # Returns createArg + signature — frontend must do the on-chain tx
        return r.json()
