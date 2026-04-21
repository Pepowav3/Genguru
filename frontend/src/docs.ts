const DOCS: Record<string, { title: string; gengar: string; emoji: string; html: string }> = {
  intro: {
    title: "What is Meme Coach?",
    gengar: "Boo! Welcome to the docs! I'm Gengar and I'll explain everything 👻",
    emoji: "👻",
    html: `
      <h1>What is Meme Coach?</h1>
      <p class="doc-lead">An AI-powered tutorial agent that guides anyone from zero to a live meme coin on BNB Chain — without leaving the app.</p>
      <div class="doc-callout">
        <div class="doc-callout-icon">🎯</div>
        <div>Meme Coach combines an interactive step-by-step tutorial with real AI, real on-chain memory, and real token launching — all inside a mobile-first interface with a Live2D companion.</div>
      </div>
      <h2>The Problem</h2>
      <p>Launching a meme coin on Four.meme requires navigating multiple platforms, understanding bonding curves, setting up MetaMask, handling gas fees, and executing an on-chain transaction. Most newcomers give up before they start.</p>
      <h2>The Solution</h2>
      <div class="doc-grid">
        <div class="doc-grid-item"><div class="doc-grid-icon">👻</div><div class="doc-grid-label">Gengar guides you</div><div class="doc-grid-desc">AI companion walks you step by step with real answers</div></div>
        <div class="doc-grid-item"><div class="doc-grid-icon">🚀</div><div class="doc-grid-label">Launch in-app</div><div class="doc-grid-desc">Complete token launch without leaving the tutorial</div></div>
        <div class="doc-grid-item"><div class="doc-grid-icon">🧠</div><div class="doc-grid-label">Remembers you</div><div class="doc-grid-desc">On-chain memory via Unibase — Gengar never forgets</div></div>
        <div class="doc-grid-item"><div class="doc-grid-icon">📊</div><div class="doc-grid-label">Live data</div><div class="doc-grid-desc">Real trending tokens from Four.meme updated every 30s</div></div>
      </div>`,
  },
  architecture: {
    title: "Architecture",
    gengar: "It's complex inside but I make it look easy! That's my superpower 💪",
    emoji: "🏗️",
    html: `
      <h1>Architecture</h1>
      <p class="doc-lead">Meme Coach is a full-stack AI agent with a FastAPI backend and Vite/TypeScript frontend.</p>
      <div class="doc-arch">
        <div class="doc-arch-layer">
          <div class="doc-arch-label">Frontend</div>
          <div class="doc-arch-items">
            <span class="doc-tag">Vite + TypeScript</span>
            <span class="doc-tag">PIXI.js v6</span>
            <span class="doc-tag">Live2D Cubism 4</span>
            <span class="doc-tag">ethers.js v6</span>
          </div>
        </div>
        <div class="doc-arch-arrow">↕</div>
        <div class="doc-arch-layer">
          <div class="doc-arch-label">Backend</div>
          <div class="doc-arch-items">
            <span class="doc-tag">FastAPI</span>
            <span class="doc-tag">Python 3.14</span>
            <span class="doc-tag">OpenAI GPT-4o</span>
            <span class="doc-tag">httpx</span>
          </div>
        </div>
        <div class="doc-arch-arrow">↕</div>
        <div class="doc-arch-layer">
          <div class="doc-arch-label">External</div>
          <div class="doc-arch-items">
            <span class="doc-tag purple">Unibase Membase</span>
            <span class="doc-tag green">Four.meme API</span>
            <span class="doc-tag gold">BNB Chain</span>
          </div>
        </div>
      </div>
      <h2>Request Flow</h2>
      <div class="doc-flow">
        <div class="doc-flow-step"><span class="doc-flow-num">1</span>User chats with Gengar in the browser</div>
        <div class="doc-flow-step"><span class="doc-flow-num">2</span>Frontend POSTs to <code>/api/chat</code> with wallet address as user_id</div>
        <div class="doc-flow-step"><span class="doc-flow-num">3</span>Backend loads conversation history from Unibase, calls GPT-4o</div>
        <div class="doc-flow-step"><span class="doc-flow-num">4</span>Agent may call tools (trending tokens, token info) before responding</div>
        <div class="doc-flow-step"><span class="doc-flow-num">5</span>Response saved to Unibase, returned to frontend</div>
        <div class="doc-flow-step"><span class="doc-flow-num">6</span>Gengar speaks the reply with typewriter animation</div>
      </div>`,
  },
  gengar: {
    title: "Gengar AI Agent",
    gengar: "That's me! I run on GPT-4o and I actually know what I'm talking about 😤",
    emoji: "🤖",
    html: `
      <h1>Gengar AI Agent</h1>
      <p class="doc-lead">Gengar is powered by GPT-4o with function calling, custom system prompt, and persistent on-chain memory.</p>
      <h2>System Prompt</h2>
      <p>Gengar's persona is defined as a meme coin expert on Four.meme with deep knowledge of BNB Chain, bonding curves, PancakeSwap, and launch strategy. The prompt is crafted to be helpful and direct — not preachy.</p>
      <h2>Tool Use (Function Calling)</h2>
      <div class="doc-code">
<pre>TOOLS = [
  get_trending_tokens(limit)   → live HOT tokens from Four.meme
  get_token_info(symbol)       → price, volume, trades for a token
]</pre>
      </div>
      <p>When you ask <em>"what's trending right now?"</em> Gengar automatically calls <code>get_trending_tokens</code> and injects live data into its response before answering.</p>
      <h2>Live2D Integration</h2>
      <div class="doc-grid">
        <div class="doc-grid-item"><div class="doc-grid-icon">👁️</div><div class="doc-grid-label">Eye tracking</div><div class="doc-grid-desc">Eyes follow your cursor anywhere on screen</div></div>
        <div class="doc-grid-item"><div class="doc-grid-icon">😮</div><div class="doc-grid-label">Expressions</div><div class="doc-grid-desc">TongueOut on wallet connect, celebration on token launch</div></div>
        <div class="doc-grid-item"><div class="doc-grid-icon">🌬️</div><div class="doc-grid-label">Idle breathing</div><div class="doc-grid-desc">Subtle scale pulse via PIXI ticker</div></div>
      </div>`,
  },
  memory: {
    title: "Unibase Memory",
    gengar: "I literally never forget you. Your conversations live on BNB Chain forever 🔗",
    emoji: "🧠",
    html: `
      <h1>Unibase Memory</h1>
      <p class="doc-lead">Every conversation with Gengar is stored permanently on BNB Chain using Unibase Membase — decentralized, trustless, forever.</p>
      <div class="doc-callout doc-callout-green">
        <div class="doc-callout-icon">✅</div>
        <div>Agent registered on-chain · Hub: <code>testnet.hub.membase.io</code> · Network: BSC Testnet</div>
      </div>
      <h2>How it Works</h2>
      <div class="doc-flow">
        <div class="doc-flow-step"><span class="doc-flow-num">1</span>User connects wallet → wallet address becomes their permanent user_id</div>
        <div class="doc-flow-step"><span class="doc-flow-num">2</span>Every message added via <code>MultiMemory.add(message, conversation_id)</code></div>
        <div class="doc-flow-step"><span class="doc-flow-num">3</span>SDK uploads to Unibase hub asynchronously in background thread</div>
        <div class="doc-flow-step"><span class="doc-flow-num">4</span>On next visit, <code>preload_from_hub=True</code> restores full history</div>
        <div class="doc-flow-step"><span class="doc-flow-num">5</span>Token launches also saved as <code>system</code> events with Four.meme link</div>
      </div>
      <h2>SDK Setup</h2>
      <div class="doc-code">
<pre>from membase.memory.multi_memory import MultiMemory
from membase.chain.chain import membase_chain

membase_chain.register("meme-coach-agent")  # one-time on-chain tx

memory = MultiMemory(
    membase_account=MEMBASE_ACCOUNT,
    auto_upload_to_hub=True,
    preload_from_hub=True,
)</pre>
      </div>
      <h2>Identity</h2>
      <p>Before wallet connection, a stable anonymous ID is stored in <code>localStorage</code>. Once connected, the wallet address (lowercased) becomes the permanent <code>conversation_id</code> — linking all future sessions to the same on-chain history.</p>`,
  },
  launch: {
    title: "Token Launch",
    gengar: "This is the most exciting part. You can launch a real token right from the tutorial! 🚀",
    emoji: "🚀",
    html: `
      <h1>Token Launch</h1>
      <p class="doc-lead">The full Four.meme token launch flow runs entirely inside the tutorial — no external tools needed.</p>
      <h2>Launch Flow</h2>
      <div class="doc-flow">
        <div class="doc-flow-step"><span class="doc-flow-num">1</span><strong>Auth</strong> — GET nonce from Four.meme → <code>personal_sign</code> in MetaMask → POST login → receive <code>accessToken</code></div>
        <div class="doc-flow-step"><span class="doc-flow-num">2</span><strong>Upload logo</strong> — File selected locally → FormData POST to <code>/api/launch/upload-file</code> → proxied to Four.meme CDN → returns hosted URL</div>
        <div class="doc-flow-step"><span class="doc-flow-num">3</span><strong>Create token config</strong> — POST to Four.meme API with name, symbol, description, image, category, socials → receives <code>createArg</code> + <code>signature</code></div>
        <div class="doc-flow-step"><span class="doc-flow-num">4</span><strong>Read launch fee</strong> — <code>eth_call</code> to Manager contract selector <code>0x009523a2</code> → <code>_launchFee()</code></div>
        <div class="doc-flow-step"><span class="doc-flow-num">5</span><strong>On-chain tx</strong> — <code>createToken(createArg, sig)</code> with <code>value = launchFee + devBuy</code></div>
        <div class="doc-flow-step"><span class="doc-flow-num">6</span><strong>Confirm</strong> — Wait for receipt → extract token address from logs → display Four.meme link → save to Unibase memory</div>
      </div>
      <h2>Contracts</h2>
      <div class="doc-code">
<pre>Manager: 0x5c952063c7fc8610FFDB798152D69F0B9550762b
Network: BNB Smart Chain (BSC)
Launch fee: ~0.005 BNB (read live from contract)
Gas limit: 2,000,000</pre>
      </div>
      <h2>Dev Buy</h2>
      <p>Optional — if you enter a BNB amount in the Dev Buy field, it's added to the <code>value</code> of the transaction. The Four.meme contract executes your buy atomically at launch price.</p>`,
  },
  market: {
    title: "Live Market Data",
    gengar: "I watch the market 24/7 so you don't have to. You're welcome 😎",
    emoji: "📊",
    html: `
      <h1>Live Market Data</h1>
      <p class="doc-lead">Real-time token data from Four.meme's own API — no Bitquery dependency required.</p>
      <h2>Endpoints Used</h2>
      <div class="doc-code">
<pre>POST https://four.meme/meme-api/v1/public/token/ranking

# HOT tokens (trending by volume)
{ "type": "HOT", "pageSize": 8 }

# Graduated tokens (listed on PancakeSwap)
{ "type": "DEX", "pageSize": 8 }</pre>
      </div>
      <h2>Data Fields</h2>
      <div class="doc-grid">
        <div class="doc-grid-item"><div class="doc-grid-icon">💰</div><div class="doc-grid-label">price</div><div class="doc-grid-desc">Current token price in USD</div></div>
        <div class="doc-grid-item"><div class="doc-grid-icon">📈</div><div class="doc-grid-label">cap</div><div class="doc-grid-desc">Market cap in USD</div></div>
        <div class="doc-grid-item"><div class="doc-grid-icon">⚡</div><div class="doc-grid-label">hourVol</div><div class="doc-grid-desc">1h trading volume</div></div>
        <div class="doc-grid-item"><div class="doc-grid-icon">📉</div><div class="doc-grid-label">hourIncrease</div><div class="doc-grid-desc">1h price change %</div></div>
      </div>
      <p>The panel auto-refreshes every <strong>30 seconds</strong>. Graduated tokens (type=DEX) are tokens whose bonding curve completed and were automatically listed on PancakeSwap.</p>`,
  },
  fourmeme: {
    title: "Four.meme Skills",
    gengar: "Four.meme is home. I know every endpoint by heart 🏠",
    emoji: "🎯",
    html: `
      <h1>Four.meme Agentic Skills</h1>
      <p class="doc-lead">Meme Coach uses Four.meme's full API suite — auth, upload, create, and ranking — proxied through the FastAPI backend.</p>
      <h2>API Base</h2>
      <div class="doc-code"><pre>https://four.meme/meme-api/v1</pre></div>
      <h2>Endpoints</h2>
      <div class="doc-flow">
        <div class="doc-flow-step"><span class="doc-flow-num">POST</span><code>/private/user/nonce/generate</code> — Get nonce for wallet signature</div>
        <div class="doc-flow-step"><span class="doc-flow-num">POST</span><code>/private/user/login/dex</code> — Exchange signature for accessToken</div>
        <div class="doc-flow-step"><span class="doc-flow-num">POST</span><code>/private/token/upload</code> — Upload image to Four.meme CDN</div>
        <div class="doc-flow-step"><span class="doc-flow-num">POST</span><code>/private/token/create</code> — Create token config, receive createArg + signature</div>
        <div class="doc-flow-step"><span class="doc-flow-num">GET</span><code>/public/config</code> — Fetch current BNB raise params (totalAmount, saleRate…)</div>
        <div class="doc-flow-step"><span class="doc-flow-num">POST</span><code>/public/token/ranking</code> — HOT / NEW / DEX token lists</div>
      </div>
      <h2>Why a Backend Proxy?</h2>
      <p>Four.meme's API requires <code>origin: https://four.meme</code> headers. The FastAPI backend proxies all requests to bypass CORS restrictions while keeping the frontend clean.</p>`,
  },
  wallet: {
    title: "Wallet & Auth",
    gengar: "Your keys, your coins. I just help you use them safely 🔐",
    emoji: "🦊",
    html: `
      <h1>Wallet & Authentication</h1>
      <p class="doc-lead">MetaMask-based wallet connection with auto-reconnect and one-time signature flow.</p>
      <h2>Connection Flow</h2>
      <div class="doc-flow">
        <div class="doc-flow-step"><span class="doc-flow-num">1</span><strong>First visit</strong> — <code>eth_requestAccounts</code> → MetaMask popup → user approves</div>
        <div class="doc-flow-step"><span class="doc-flow-num">2</span><strong>Signature</strong> — <code>personal_sign</code> proves ownership without gas</div>
        <div class="doc-flow-step"><span class="doc-flow-num">3</span><strong>Saved</strong> — Address stored in <code>localStorage</code> under <code>meme-coach-wallet</code></div>
        <div class="doc-flow-step"><span class="doc-flow-num">4</span><strong>Return visits</strong> — <code>eth_accounts</code> (no popup) auto-restores connection silently on page load</div>
      </div>
      <h2>Identity</h2>
      <p>The wallet address (lowercased) is used as <code>user_id</code> for all API calls. This links the user's chat history, token launches, and Unibase memory to their permanent Web3 identity.</p>
      <div class="doc-callout">
        <div class="doc-callout-icon">🔒</div>
        <div>No private keys are ever sent to the backend. All signing happens locally in MetaMask. The backend only receives the wallet address and the resulting signature.</div>
      </div>`,
  },
  bnb: {
    title: "BNB Chain",
    gengar: "BNB Chain is the fastest way to launch memes. Low fees, big energy! ⚡",
    emoji: "⚡",
    html: `
      <h1>BNB Chain Integration</h1>
      <p class="doc-lead">Meme Coach operates entirely on BNB Smart Chain — the backbone of Four.meme and the cheapest major EVM chain for meme coins.</p>
      <h2>Why BNB Chain?</h2>
      <div class="doc-grid">
        <div class="doc-grid-item"><div class="doc-grid-icon">⚡</div><div class="doc-grid-label">~3s block time</div><div class="doc-grid-desc">Transactions confirm in seconds</div></div>
        <div class="doc-grid-item"><div class="doc-grid-icon">💸</div><div class="doc-grid-label">~$0.05 gas</div><div class="doc-grid-desc">Fraction of Ethereum gas costs</div></div>
        <div class="doc-grid-item"><div class="doc-grid-icon">🏦</div><div class="doc-grid-label">PancakeSwap</div><div class="doc-grid-desc">Auto-listed on graduation</div></div>
        <div class="doc-grid-item"><div class="doc-grid-icon">👥</div><div class="doc-grid-label">812K daily users</div><div class="doc-grid-desc">Largest meme coin community</div></div>
      </div>
      <h2>On-Chain Interactions</h2>
      <div class="doc-flow">
        <div class="doc-flow-step"><span class="doc-flow-num">READ</span><code>_launchFee()</code> — Reads current launch fee from Manager contract</div>
        <div class="doc-flow-step"><span class="doc-flow-num">WRITE</span><code>createToken(createArg, sig)</code> — Deploys token + seeds bonding curve</div>
        <div class="doc-flow-step"><span class="doc-flow-num">EVENT</span><code>LiquidityAdded</code> — Fired when token graduates to PancakeSwap</div>
      </div>
      <div class="doc-callout doc-callout-green">
        <div class="doc-callout-icon">🔗</div>
        <div>Unibase Membase also runs on BSC Testnet — on-chain memory storage is native to the same ecosystem.</div>
      </div>`,
  },
};

const GENGAR_EMOTES: Record<string, string> = {
  intro:        "👻",
  architecture: "🏗️",
  gengar:       "🤖",
  memory:       "🧠",
  launch:       "🚀",
  market:       "📊",
  fourmeme:     "🎯",
  wallet:       "🦊",
  bnb:          "⚡",
};

export function initDocs(): void {
  const btn     = document.getElementById("btn-docs")!;
  const overlay = document.getElementById("docs-overlay")!;
  const close   = document.getElementById("docs-close")!;
  const body    = document.getElementById("docs-body")!;
  const bubble  = document.getElementById("docs-gengar-bubble")!;
  const emoji   = document.getElementById("docs-gengar-emoji")!;

  function loadDoc(key: string) {
    const doc = DOCS[key];
    if (!doc) return;

    // Update content
    body.innerHTML = doc.html;
    body.scrollTop = 0;

    // Update Gengar
    emoji.textContent = doc.emoji;
    bubble.textContent = doc.gengar;
    bubble.classList.remove("bubble-pop");
    void bubble.offsetWidth; // reflow to restart animation
    bubble.classList.add("bubble-pop");

    // Update nav
    document.querySelectorAll(".docs-nav-link").forEach(el => {
      el.classList.toggle("active", (el as HTMLElement).dataset.doc === key);
    });
  }

  // Nav clicks
  document.getElementById("docs-nav")!.addEventListener("click", (e) => {
    const link = (e.target as HTMLElement).closest(".docs-nav-link") as HTMLElement | null;
    if (link?.dataset.doc) loadDoc(link.dataset.doc);
  });

  btn.addEventListener("click", () => {
    overlay.style.display = "flex";
    loadDoc("intro");
  });

  close.addEventListener("click", () => { overlay.style.display = "none"; });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.style.display !== "none") overlay.style.display = "none";
  });
}
