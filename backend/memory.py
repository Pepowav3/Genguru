import os
import threading
from dotenv import load_dotenv

load_dotenv()

MEMBASE_ACCOUNT    = os.getenv("MEMBASE_ACCOUNT", "")
MEMBASE_SECRET_KEY = os.getenv("MEMBASE_SECRET_KEY", "")
MEMBASE_ID         = os.getenv("MEMBASE_ID", "meme-coach-agent")

try:
    from membase.memory.multi_memory import MultiMemory
    from membase.memory.message import Message
    MEMBASE_AVAILABLE = True
except (ImportError, Exception):
    MEMBASE_AVAILABLE = False

try:
    from membase.chain.chain import membase_chain
    CHAIN_AVAILABLE = True
except (ImportError, Exception):
    CHAIN_AVAILABLE = False

# Single MultiMemory instance — no preload at startup, fetch per-user on demand
_multi: "MultiMemory | None" = None
_multi_lock = threading.Lock()
# Track which user_ids have already been loaded from the hub in this process
_hub_loaded: set[str] = set()
_hub_loaded_lock = threading.Lock()


def _get_multi() -> "MultiMemory | None":
    """Return (and lazily init) the shared MultiMemory. Fast — no hub preload."""
    global _multi
    if _multi is not None:
        return _multi
    if not (MEMBASE_AVAILABLE and MEMBASE_ACCOUNT and MEMBASE_SECRET_KEY):
        return None
    with _multi_lock:
        if _multi is not None:
            return _multi
        try:
            if CHAIN_AVAILABLE:
                try:
                    membase_chain.register(MEMBASE_ID)
                    print(f"[Memory] Agent '{MEMBASE_ID}' registered on-chain")
                except Exception as e:
                    print(f"[Memory] On-chain registration skipped: {e}")
            _multi = MultiMemory(
                membase_account=MEMBASE_ACCOUNT,
                auto_upload_to_hub=True,
                preload_from_hub=False,   # ← fast init; we load per-user on demand
            )
            print("[Memory] Unibase MultiMemory active")
        except Exception as e:
            print(f"[Memory] Membase init failed, using local fallback: {e}")
    return _multi


def _ensure_user_loaded(multi: "MultiMemory", user_id: str) -> None:
    """Load a specific user's history from the hub the first time it's needed."""
    with _hub_loaded_lock:
        if user_id in _hub_loaded:
            return
        _hub_loaded.add(user_id)   # mark before loading to prevent concurrent loads
    try:
        multi.load_from_hub(user_id)
    except Exception as e:
        print(f"[Memory] Hub load for {user_id} failed: {e}")


# In-process session cache
_sessions: dict[str, "AgentMemory"] = {}
# Local fallback when Membase is unavailable
_local_store: dict[str, list[dict]] = {}


class AgentMemory:
    def __init__(self, user_id: str):
        self.user_id = user_id

    @property
    def _multi(self):
        return _get_multi()

    def add(self, role: str, content: str):
        multi = _get_multi()
        if multi:
            try:
                multi.add(
                    Message(name=self.user_id, content=content, role=role, metadata=""),
                    self.user_id,
                )
                return
            except Exception as e:
                print(f"[Memory] Membase add failed: {e}")
        _local_store.setdefault(self.user_id, []).append({"role": role, "content": content})

    def get_history(self, last_n: int = 20) -> list[dict]:
        multi = _get_multi()
        if multi:
            try:
                _ensure_user_loaded(multi, self.user_id)
                msgs = multi.get(recent_n=last_n, conversation_id=self.user_id)
                return [{"role": getattr(m, "_role", "user"), "content": getattr(m, "_content", "")} for m in msgs]
            except Exception:
                pass
        return _local_store.get(self.user_id, [])[-last_n:]

    def get_all(self) -> list[dict]:
        multi = _get_multi()
        if multi:
            try:
                _ensure_user_loaded(multi, self.user_id)
                msgs = multi.get(conversation_id=self.user_id)
                return [
                    {
                        "role":      getattr(m, "_role", "?"),
                        "content":   getattr(m, "_content", ""),
                        "timestamp": getattr(m, "_timestamp", ""),
                    }
                    for m in msgs
                ]
            except Exception:
                pass
        return [{"role": m["role"], "content": m["content"], "timestamp": ""} for m in _local_store.get(self.user_id, [])]


def get_memory(user_id: str) -> AgentMemory:
    if user_id not in _sessions:
        _sessions[user_id] = AgentMemory(user_id)
    return _sessions[user_id]
