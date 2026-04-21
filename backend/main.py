from fastapi import FastAPI, UploadFile, File, Form, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse
from pydantic import BaseModel
from typing import Optional
from agent import chat
from fourmeme_data import get_trending_tokens, get_graduated_tokens, BITQUERY_URL, HEADERS
from fourmeme_launch import get_nonce, login, upload_image, upload_image_bytes, create_token
from memory import get_memory, MEMBASE_AVAILABLE
import os

app = FastAPI(title="Meme Coach Agent API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    user_id: str
    message: str


class ChatResponse(BaseModel):
    reply: str


@app.post("/chat", response_model=ChatResponse)
def chat_endpoint(req: ChatRequest):
    reply = chat(req.user_id, req.message)
    return ChatResponse(reply=reply)


@app.get("/tokens/trending")
def trending_tokens(limit: int = 8):
    return get_trending_tokens(limit)


@app.get("/tokens/graduated")
def graduated_tokens(limit: int = 8):
    return get_graduated_tokens(limit)


# ── Four.meme Launch endpoints ────────────────────────────────────────────

class NonceRequest(BaseModel):
    address: str

class LoginRequest(BaseModel):
    address: str
    signature: str

class UploadImageRequest(BaseModel):
    image_url: str
    access_token: str

class CreateTokenRequest(BaseModel):
    access_token: str
    name: str
    symbol: str
    description: str
    image_url: str
    label: Optional[str] = "Meme"
    dev_buy_bnb: Optional[str] = "0"
    web_url: Optional[str] = ""
    twitter_url: Optional[str] = ""
    telegram_url: Optional[str] = ""

@app.post("/launch/nonce")
async def launch_nonce(req: NonceRequest):
    return await get_nonce(req.address)

@app.post("/launch/login")
async def launch_login(req: LoginRequest):
    return await login(req.address, req.signature)

@app.post("/launch/upload-image")
async def launch_upload(req: UploadImageRequest):
    return await upload_image(req.image_url, req.access_token)

@app.post("/launch/upload-file")
async def launch_upload_file(
    access_token: str = Form(...),
    file: UploadFile = File(...),
):
    content = await file.read()
    ct = file.content_type or "image/jpeg"
    return await upload_image_bytes(content, ct, access_token)

@app.post("/launch/create")
async def launch_create(req: CreateTokenRequest):
    return await create_token(
        access_token=req.access_token,
        name=req.name,
        symbol=req.symbol,
        description=req.description,
        image_url=req.image_url,
        label=req.label or "Meme",
        dev_buy_bnb=req.dev_buy_bnb or "0",
        web_url=req.web_url or "",
        twitter_url=req.twitter_url or "",
        telegram_url=req.telegram_url or "",
    )


@app.get("/debug/raw-trending")
def debug_trending():
    """Returns raw Bitquery response so we can see exact field names."""
    import requests
    query = """
    {
      EVM(network: bsc) {
        DEXTradeByTokens(
          orderBy: {descendingByField: "volumeUsd"}
          limit: {count: 2}
          where: {
            Trade: {
              Dex: {
                OwnerAddress: {is: "0x5c952063c7fc8610FFDB798152D69F0B9550762b"}
              }
            }
          }
        ) {
          Trade {
            Currency { Name Symbol SmartContract }
            PriceInUSD
            AmountInUSD
          }
          volumeUsd: sum(of: Trade_AmountInUSD)
          trades: count
        }
      }
    }
    """
    resp = requests.post(BITQUERY_URL, json={"query": query}, headers=HEADERS, timeout=12)
    return resp.json()


@app.get("/debug/raw-graduated")
def debug_graduated():
    """Returns raw Bitquery LiquidityAdded events to see exact argument names."""
    import requests
    query = """
    {
      EVM(dataset: realtime, network: bsc) {
        Events(
          limit: {count: 2}
          orderBy: {descending: Block_Time}
          where: {
            LogHeader: {
              Address: {is: "0x5c952063c7fc8610ffdb798152d69f0b9550762b"}
            }
            Log: {Signature: {Name: {is: "LiquidityAdded"}}}
          }
        ) {
          Block { Time }
          Transaction { Hash }
          Arguments {
            Name
            Value {
              ... on EVM_ABI_Integer_Value_Arg  { integer }
              ... on EVM_ABI_Address_Value_Arg  { address }
              ... on EVM_ABI_BigInt_Value_Arg   { bigInteger }
              ... on EVM_ABI_String_Value_Arg   { string }
              ... on EVM_ABI_Boolean_Value_Arg  { bool }
            }
          }
        }
      }
    }
    """
    resp = requests.post(BITQUERY_URL, json={"query": query}, headers=HEADERS, timeout=12)
    return resp.json()


class StepProgressRequest(BaseModel):
    user_id: str
    step_index: int
    step_title: str

@app.post("/progress/step")
def save_step_progress(req: StepProgressRequest):
    """Save a completed tutorial step to persistent memory."""
    mem = get_memory(req.user_id)
    mem.add("system", f"✅ STEP {req.step_index} COMPLETED: {req.step_title}")
    return {"ok": True}

@app.get("/progress/{user_id}")
def get_step_progress(user_id: str):
    """Return list of completed step indices by parsing memory."""
    mem = get_memory(user_id)
    messages = mem.get_all()
    completed = set()
    for m in messages:
        c = m.get("content", "")
        if m.get("role") == "system" and c.startswith("✅ STEP "):
            try:
                idx = int(c.split(" ")[2])
                completed.add(idx)
            except Exception:
                pass
    return {"completed": sorted(completed)}


class MemoryEventRequest(BaseModel):
    user_id: str
    event: str
    data: dict = {}

@app.post("/memory/event")
def memory_event(req: MemoryEventRequest):
    """Save a structured event to the user's persistent memory."""
    mem = get_memory(req.user_id)
    if req.event == "token_launched":
        name       = req.data.get("name", "Unknown")
        symbol     = req.data.get("symbol", "?")
        token_addr = req.data.get("token_address", "")
        tx_hash    = req.data.get("tx_hash", "")
        four_url   = f"https://four.meme/token/{token_addr}" if token_addr else ""
        content = (
            f"🚀 TOKEN LAUNCHED: {name} (${symbol})"
            + (f" | Four.meme: {four_url}" if four_url else "")
            + (f" | TX: {tx_hash}" if tx_hash else "")
            + f" | Contract: {token_addr}"
        )
        mem.add("system", content)
    return {"ok": True}


@app.get("/memory/{user_id}")
def get_user_memory(user_id: str):
    """Return stored chat messages for a user (persistent across sessions)."""
    mem      = get_memory(user_id)
    messages = mem.get_all()
    return {
        "user_id":           user_id,
        "membase_active":    mem._multi is not None,
        "membase_available": MEMBASE_AVAILABLE,
        "count":             len(messages),
        "messages":          messages,
    }


@app.get("/health")
def health():
    return {"status": "ok", "agent": "Meme Coach"}

