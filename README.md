# GenGuru – Open Source

GenGuru is an AI-powered meme coin education agent featuring a Live2D Gengar character, on-chain raid mechanics, Twitter integration, and a standalone mobile learning app.

---

## Project Structure

```
genguruOPENSOURCE/
├── backend/          # Python FastAPI agent (AI logic, Twitter, Membase)
├── api/              # Vercel serverless entry point (index.py)
├── frontend/         # Vite + TypeScript web app (ethers.js, Live2D)
├── contracts/        # Solidity smart contracts (deploy via Remix or Hardhat)
├── Gengar/           # Live2D model assets
├── mobile-app/       # Standalone Vite + Capacitor mobile app (Android)
├── vercel.json       # Vercel build config (not sensitive)
├── requirements.txt  # Python dependencies
└── start.bat         # Local dev launcher (Windows)
```

---

## Prerequisites

- Python 3.10+
- Node.js 18+
- A Vercel account (for deployment) — or run locally

---

## Environment Variables

### Backend (root `.env`)

Copy `.env.example` to `.env` and fill in your values:

| Variable | Description |
|---|---|
| `OPENAI_API_KEY` | OpenAI API key — [platform.openai.com](https://platform.openai.com/api-keys) |
| `OPENAI_MODEL` | Model to use (default: `gpt-4o`) |
| `BITQUERY_API_KEY` | Bitquery API key — [bitquery.io](https://bitquery.io) |
| `MEMBASE_ACCOUNT` | Your Membase wallet address (optional) |
| `MEMBASE_SECRET_KEY` | Your Membase secret key (optional) |
| `MEMBASE_ID` | Agent identifier (default: `meme-coach-agent`) |
| `MEMBASE_HUB` | Membase hub URL (default: `https://testnet.hub.membase.io`) |
| `TWITTER_CLIENT_ID` | Twitter OAuth 2.0 client ID |
| `TWITTER_CLIENT_SECRET` | Twitter OAuth 2.0 client secret |
| `ORACLE_PRIVATE_KEY` | Private key of the wallet used as oracle for raids |
| `RAID_POOL_ADDRESS` | Deployed RaidPool contract address |
| `GENGURU_TOKEN_ADDRESS` | Deployed GenGuru ERC-20 token address |

### Frontend (`frontend/.env`)

Copy `frontend/.env.example` to `frontend/.env`:

| Variable | Description |
|---|---|
| `VITE_RAID_POOL_ADDRESS` | Deployed RaidPool contract address |
| `VITE_GENGURU_TOKEN_ADDRESS` | Deployed GenGuru ERC-20 token address |

---

## Local Development

### 1. Install Python dependencies

```bash
pip install -r requirements.txt
```

### 2. Start the backend

```bash
cd backend
uvicorn main:app --reload --port 8000
```

### 3. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`. The frontend proxies `/api/*` requests to the backend.

On Windows you can also run `start.bat` from the project root to launch both in separate terminal windows.

---

## Deployment (Vercel)

1. Fork this repo and push to GitHub.
2. Import the repo in [vercel.com](https://vercel.com) — do **not** use the original project's `.vercel/` config (it is excluded).
3. Set all environment variables from the table above in the Vercel dashboard (Settings → Environment Variables).
4. Deploy. Vercel will run `cd frontend && npm install && npm run build` automatically per `vercel.json`.

---

## Smart Contracts

The `contracts/` folder is the place to put your Solidity source files for `GenGuruToken.sol` and `RaidPool.sol`. Deploy them using [Remix](https://remix.ethereum.org) or Hardhat, then paste the resulting addresses into your `.env` and `frontend/.env`.

---

## Mobile App (`mobile-app/`)

The `mobile-app/` directory is a standalone Vite + Capacitor project — the same Genguru tutorial experience packaged as an Android app.

### Setup

```bash
cd mobile-app
npm install
```

Create `mobile-app/.env` from `mobile-app/.env.example` and add your Groq API key:

```
VITE_GROQ_API_KEY=your_groq_api_key_here
```

Get a free Groq key at [console.groq.com](https://console.groq.com).

> **Security note:** Vite bundles `VITE_*` variables into the client JavaScript at build time. For production deployments, consider routing AI chat requests through a backend proxy so the key is never shipped in client code. See the comment at the top of `mobile-app/src/main.ts` for details.

### Run in browser

```bash
npm run dev
```

### Build and run on Android

```bash
npm run android
```

This requires Android Studio and the Android SDK to be installed.

---

## Architecture Overview

```
User Browser
    │
    ├── /          → Vite frontend (TypeScript, ethers.js, Live2D)
    │
    └── /api/*     → Vercel serverless → FastAPI backend
                          │
                          ├── OpenAI GPT-4o  (AI coach)
                          ├── Bitquery       (on-chain token data)
                          ├── Twitter OAuth  (raid tweets)
                          └── Membase        (agent memory, optional)
```

---

## License

MIT — see `LICENSE` file (add one before publishing).
