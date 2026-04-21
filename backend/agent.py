import os
import json
from openai import OpenAI
from dotenv import load_dotenv

from prompts import SYSTEM_PROMPT
from memory import get_memory
from fourmeme_data import get_trending_tokens, get_token_info, get_token_mcap, get_graduated_tokens, format_market_context

load_dotenv()

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
MODEL = os.getenv("OPENAI_MODEL", "gpt-4o")

# Tools the agent can call
TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "get_trending_tokens",
            "description": "Get the current trending meme coins on Four.meme by volume. Use this when the user asks about what's hot right now, market examples, or current tokens.",
            "parameters": {
                "type": "object",
                "properties": {
                    "limit": {
                        "type": "integer",
                        "description": "Number of tokens to return (default 5)",
                        "default": 5,
                    }
                },
                "required": [],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "get_graduated_tokens",
            "description": "Get the latest tokens that have graduated (migrated to PancakeSwap DEX) on Four.meme. Use this when the user asks about graduated tokens, latest listings, or tokens that completed their bonding curve.",
            "parameters": {
                "type": "object",
                "properties": {
                    "limit": {
                        "type": "integer",
                        "description": "Number of tokens to return (default 5)",
                        "default": 5,
                    }
                },
                "required": [],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "get_token_mcap",
            "description": "Get the real market cap (mcap) of a token by its contract address. For graduated tokens uses GeckoTerminal (real DEX price). For bonding curve tokens uses Four.meme. Use this when the user asks about market cap, mcap, or token value by address.",
            "parameters": {
                "type": "object",
                "properties": {
                    "address": {
                        "type": "string",
                        "description": "The token contract address (0x...)",
                    }
                },
                "required": ["address"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "get_token_info",
            "description": "Get detailed info about a specific token on Four.meme by its symbol (e.g. PEPE, DOGE, ELON). Use this when the user asks about a specific token.",
            "parameters": {
                "type": "object",
                "properties": {
                    "symbol": {
                        "type": "string",
                        "description": "The token ticker symbol to look up",
                    }
                },
                "required": ["symbol"],
            },
        },
    },
]


def run_tool(name: str, args: dict) -> str:
    if name == "get_graduated_tokens":
        tokens = get_graduated_tokens(args.get("limit", 5))
        if not tokens or "error" in tokens[0]:
            return "No graduated tokens found."
        lines = ["Latest graduated tokens on Four.meme (now on PancakeSwap):"]
        for i, t in enumerate(tokens, 1):
            mcap_str = f"${t['cap_usd']:,.0f}" if t.get("cap_usd") else "N/A"
            lines.append(
                f"{i}. {t['symbol']} ({t['name']}) — "
                f"MCap: {mcap_str} | Contract: {t['contract']}"
            )
        return "\n".join(lines)
    elif name == "get_token_mcap":
        result = get_token_mcap(args["address"])
        if "error" in result:
            return f"Error getting mcap: {result['error']}"
        mcap = result.get("mcap_usd")
        mcap_str = f"${mcap:,.2f}" if mcap else "unavailable"
        price = result.get("price_usd")
        price_str = f"${price:.8f}" if price else "N/A"
        vol = result.get("volume_24h_usd")
        vol_str = f"${vol:,.2f}" if vol else "N/A"
        return (
            f"Token: {result['symbol']} ({result['name']})\n"
            f"Contract: {result['address']}\n"
            f"Market Cap: {mcap_str}\n"
            f"Price: {price_str}\n"
            f"Volume 24h: {vol_str}\n"
            f"Status: {result['status']} (source: {result['source']})"
        )
    elif name == "get_trending_tokens":
        tokens = get_trending_tokens(args.get("limit", 5))
        return format_market_context(tokens)
    elif name == "get_token_info":
        info = get_token_info(args["symbol"])
        if "error" in info:
            return f"Could not find token: {info['error']}"
        return json.dumps(info, indent=2)
    return "Unknown tool"


def _build_live_context() -> str:
    """Fetch fresh market data and format it for injection into the system prompt."""
    lines = []

    graduated = get_graduated_tokens(5)
    if graduated and "error" not in graduated[0]:
        lines.append("## Live Graduated Tokens (just migrated to PancakeSwap, fetched right now):")
        for i, t in enumerate(graduated, 1):
            # Always fetch real mcap from GeckoTerminal for graduated tokens
            contract = t.get("contract", "")
            mcap_str = "N/A"
            price_str = "N/A"
            if contract:
                mcap_data = get_token_mcap(contract)
                if "error" not in mcap_data:
                    mcap = mcap_data.get("mcap_usd")
                    price = mcap_data.get("price_usd")
                    mcap_str = f"${mcap:,.0f}" if mcap else "N/A"
                    price_str = f"${price:.8f}" if price else "N/A"
            lines.append(
                f"{i}. {t['symbol']} ({t['name']}) | Contract: {contract} | MCap: {mcap_str} | Price: {price_str}"
            )

    return "\n".join(lines)


def chat(user_id: str, user_message: str) -> str:
    memory = get_memory(user_id)
    memory.add("user", user_message)

    live_context = _build_live_context()
    system = SYSTEM_PROMPT + f"\n\n---\n{live_context}\n---\n" if live_context else SYSTEM_PROMPT

    messages = [{"role": "system", "content": system}] + memory.get_history()

    # First call — may trigger tool use
    response = client.chat.completions.create(
        model=MODEL,
        messages=messages,
        tools=TOOLS,
        tool_choice="auto",
    )

    msg = response.choices[0].message

    # Handle tool calls
    while msg.tool_calls:
        tool_results = []
        for tc in msg.tool_calls:
            args = json.loads(tc.function.arguments)
            result = run_tool(tc.function.name, args)
            tool_results.append({
                "role": "tool",
                "tool_call_id": tc.id,
                "content": result,
            })

        # Add assistant message with tool calls + tool results to context
        messages.append(msg)
        messages.extend(tool_results)

        # Second call with tool results
        response = client.chat.completions.create(
            model=MODEL,
            messages=messages,
            tools=TOOLS,
            tool_choice="auto",
        )
        msg = response.choices[0].message

    reply = msg.content or ""
    memory.add("assistant", reply)
    return reply
