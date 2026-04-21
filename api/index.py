import sys
import os

# Make backend modules importable
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "backend"))

from fastapi import FastAPI
from main import app as backend_app

# Vercel routes /api/* to this function.
# We mount the backend at /api so the path stripping works correctly:
#   /api/chat  →  backend_app sees  /chat
#   /api/tokens/trending  →  backend_app sees  /tokens/trending
app = FastAPI()
app.mount("/api", backend_app)
