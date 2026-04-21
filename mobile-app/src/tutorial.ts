export interface Step {
  lesson: string;
  title: string;
  gengarSpeech: string;
  content: string;
}

export interface Lesson {
  name: string;
  icon: string;
  steps: Step[];
}

export const LESSONS: Lesson[] = [
  // ─────────────────────────────────────────────
  // LESSON 1 — THE BASICS
  // ─────────────────────────────────────────────
  {
    name: "The Basics",
    icon: "🎓",
    steps: [
      {
        lesson: "The Basics",
        title: "What Is a Meme Coin?",
        gengarSpeech: "Don't underestimate meme coins. Dogecoin started as a joke and hit $88 billion. Yours might be next. 👻",
        content: `
<p>Meme coins run on community energy, not fundamentals. The stronger the tribe, the higher the chart.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🐕</span><div><strong>Dogecoin</strong> peaked at $88B market cap — started as a joke in 2013</div></div>
  <div class="info-row"><span class="info-icon">🐱</span><div><strong>Shiba Inu</strong> hit $41B at its peak — zero utility, pure community</div></div>
  <div class="info-row"><span class="info-icon">🐸</span><div><strong>PEPE</strong> reached $10B in 2024 — a 4chan meme turned crypto giant</div></div>
  <div class="info-row"><span class="info-icon">🎩</span><div><strong>WIF</strong> hit $5B — a dog wearing a hat. That's it.</div></div>
</div>
<div class="step-action"><div class="action-num">💡</div><div>Meme coins don't need whitepapers or use cases. They need <strong>narrative, momentum and a tribe</strong> willing to spread the word.</div></div>`,
      },
      {
        lesson: "The Basics",
        title: "Why They Work",
        gengarSpeech: "Meme coins are the most democratic asset class ever created. Anyone can launch, anyone can win. 👻",
        content: `
<p>Traditional finance has gatekeepers. Meme coins don't. That's the superpower.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🔓</span><div><strong>No minimum investment</strong> — anyone can buy $5 worth and feel part of something</div></div>
  <div class="info-row"><span class="info-icon">📱</span><div><strong>Memes spread instantly</strong> — one viral tweet can 10x your holder count overnight</div></div>
  <div class="info-row"><span class="info-icon">🎮</span><div><strong>It's gamified</strong> — watching your token go up feels like winning a game</div></div>
  <div class="info-row"><span class="info-icon">🤝</span><div><strong>Community identity</strong> — holders become evangelists who want the price to go up</div></div>
</div>
<div class="step-action"><div class="action-num">🧠</div><div>The psychology is simple: people buy hope. Your job as a founder is to <strong>keep that hope alive</strong> with consistent activity and energy.</div></div>`,
      },
      {
        lesson: "The Basics",
        title: "Anatomy of Success",
        gengarSpeech: "Every successful meme coin has the same DNA. Learn it, copy it, improve it. 👻🧬",
        content: `
<p>Successful meme coins share a repeatable formula. Study it carefully.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🎯</span><div><strong>Strong concept</strong> — simple, funny, instantly shareable. Gets the joke in under 3 seconds</div></div>
  <div class="info-row"><span class="info-icon">🖼️</span><div><strong>Iconic visual</strong> — a logo or character that looks great as a profile pic</div></div>
  <div class="info-row"><span class="info-icon">💬</span><div><strong>Active Telegram</strong> — hundreds of messages per day, 24/7 energy</div></div>
  <div class="info-row"><span class="info-icon">🐦</span><div><strong>Twitter presence</strong> — daily posts, reply to trending topics, raid other communities</div></div>
  <div class="info-row"><span class="info-icon">📈</span><div><strong>Volume spikes</strong> — coordinated buys create momentum that attracts new buyers</div></div>
</div>
<div class="step-action"><div class="action-num">⚡</div><div>The difference between a 10x and a rug is almost always <strong>founder commitment</strong>. Show up every day.</div></div>`,
      },
      {
        lesson: "The Basics",
        title: "Mistakes to Avoid",
        gengarSpeech: "I've seen hundreds of tokens die. Most from the same 5 mistakes. Don't be that guy. 👻",
        content: `
<p>Most meme coins fail in the first 48 hours. Here's why — and how to avoid it.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🚫</span><div><strong>High taxes</strong> — anything above 5% kills momentum. Traders see it and immediately leave</div></div>
  <div class="info-row"><span class="info-icon">🚫</span><div><strong>No LP lock</strong> — unlocked liquidity screams rug pull. Lock it for at least 6 months minimum</div></div>
  <div class="info-row"><span class="info-icon">🚫</span><div><strong>Launching with no community</strong> — if nobody's waiting to buy, there's no pump, and no narrative</div></div>
  <div class="info-row"><span class="info-icon">🚫</span><div><strong>Ghost dev</strong> — disappearing after launch destroys trust instantly and permanently</div></div>
  <div class="info-row"><span class="info-icon">🚫</span><div><strong>Copying everything</strong> — clones of clones don't go viral. Find your unique angle</div></div>
</div>
<div class="step-action"><div class="action-num">✅</div><div>Rule of thumb: if you wouldn't bet your own BNB on it, your community won't either.</div></div>`,
      },
      {
        lesson: "The Basics",
        title: "The Market Cycle",
        gengarSpeech: "Every meme coin goes through the same cycle. Knowing where you are changes everything. 👻📈",
        content: `
<p>Meme coin markets are cyclical. Recognizing the phase you're in gives you a huge edge.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">😴</span><div><strong>Accumulation</strong> — low volume, early believers buying quietly. Chart looks dead but it's loading</div></div>
  <div class="info-row"><span class="info-icon">🚀</span><div><strong>Mark-up</strong> — price discovery begins, volume spikes, FOMO kicks in. This is the fun part</div></div>
  <div class="info-row"><span class="info-icon">🎉</span><div><strong>Euphoria</strong> — everyone's talking about it, new highs daily, influencers pile in</div></div>
  <div class="info-row"><span class="info-icon">📉</span><div><strong>Distribution</strong> — early buyers exit, price drops, weak hands panic sell</div></div>
  <div class="info-row"><span class="info-icon">🔄</span><div><strong>Recovery</strong> — diamond hands hold, community rebuilds, next cycle begins stronger</div></div>
</div>
<div class="step-action"><div class="action-num">🧠</div><div>As a founder, your job is to <strong>extend the mark-up phase</strong> with catalysts and shorten the distribution phase with strong community messaging.</div></div>`,
      },
      {
        lesson: "The Basics",
        title: "Setting Realistic Goals",
        gengarSpeech: "Most meme coins fail. But the ones that succeed do so because the founders refused to quit. Know your starting line. 👻",
        content: `
<p>Unrealistic expectations destroy founders before they get momentum. Set smart milestones.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🥇</span><div><strong>Week 1 goal</strong> — 100 holders, LP locked, verified on Dexscreener</div></div>
  <div class="info-row"><span class="info-icon">🥈</span><div><strong>Month 1 goal</strong> — 500 holders, 2+ BNB daily volume, active Telegram community</div></div>
  <div class="info-row"><span class="info-icon">🥉</span><div><strong>Month 3 goal</strong> — 2000 holders, CoinGecko listing, first viral moment</div></div>
</div>
<div class="stat-row"><span>Tokens launched monthly on BSC</span><span class="stat-val">10,000+</span></div>
<div class="stat-row"><span>Survive past 30 days</span><span class="stat-val">~5%</span></div>
<div class="stat-row"><span>Reach 1000+ holders</span><span class="stat-val">~1%</span></div>
<div class="step-action"><div class="action-num">💪</div><div>The top 1% all have one thing in common: they <strong>kept showing up</strong> when everyone else gave up.</div></div>`,
      },
    ],
  },

  // ─────────────────────────────────────────────
  // LESSON 2 — YOUR CONCEPT
  // ─────────────────────────────────────────────
  {
    name: "Your Concept",
    icon: "💡",
    steps: [
      {
        lesson: "Your Concept",
        title: "Finding Your Niche",
        gengarSpeech: "The best meme coins own a specific niche. Don't try to be everything — be the best at one thing. 👻🎯",
        content: `
<p>A well-defined niche gives your token a natural audience and a reason to exist.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🐾</span><div><strong>Animal memes</strong> — dogs, cats, frogs. Timeless and universally loved. High competition though</div></div>
  <div class="info-row"><span class="info-icon">🎮</span><div><strong>Gaming/anime culture</strong> — tap into passionate fandoms who already know how to mobilize online</div></div>
  <div class="info-row"><span class="info-icon">😂</span><div><strong>Relatable struggles</strong> — "broke", "monday", "ngmi" — working-class humor connects deeply</div></div>
  <div class="info-row"><span class="info-icon">📰</span><div><strong>Current events</strong> — trending memes have built-in momentum. Move fast, these windows close</div></div>
  <div class="info-row"><span class="info-icon">🔁</span><div><strong>Meta/crypto culture</strong> — "diamond hands", "wen moon" — the crypto community laughs at itself</div></div>
</div>
<div class="step-action"><div class="action-num">🤔</div><div>Ask yourself: <strong>who will buy this and why will they tell their friends?</strong> If you can't answer that, keep brainstorming.</div></div>`,
      },
      {
        lesson: "Your Concept",
        title: "Naming Your Token",
        gengarSpeech: "The name is your first impression. Get it wrong and nothing else matters. Get it right and it spreads itself. 👻",
        content: `
<p>Great meme coin names are sticky, short and instantly visualizable.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">✅</span><div><strong>Short</strong> — 2 to 8 characters for the ticker. PEPE, WIF, FLOKI, BONK. Easy to type and remember</div></div>
  <div class="info-row"><span class="info-icon">✅</span><div><strong>Pronounceable</strong> — if people can't say it out loud, they won't spread it verbally</div></div>
  <div class="info-row"><span class="info-icon">✅</span><div><strong>Available</strong> — check Four.meme, check Twitter. Avoid confusion with existing tokens</div></div>
  <div class="info-row"><span class="info-icon">✅</span><div><strong>Search-friendly</strong> — can people find it on Google? Unique names win in SEO</div></div>
</div>
<div class="step-action"><div class="action-num">🧪</div><div>Test it: say the name out loud. Send it to 3 friends and see their reaction in 5 seconds. If they smile or laugh immediately — you have a winner.</div></div>
<div class="step-action"><div class="action-num">⚠️</div><div>Avoid names that sound like scams: "SafeX", "MegaGains", "RocketMoon" — these are red flags to experienced traders.</div></div>`,
      },
      {
        lesson: "Your Concept",
        title: "Building Your Brand",
        gengarSpeech: "A meme coin without a brand is just a contract address. Give people something to rally around. 👻🎨",
        content: `
<p>Your brand is the visual and emotional identity that makes your token recognizable everywhere.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🖼️</span><div><strong>Logo</strong> — simple, high contrast, works at 32x32 pixels. Avoid text in the logo</div></div>
  <div class="info-row"><span class="info-icon">🎨</span><div><strong>Color palette</strong> — pick 2-3 colors and use them everywhere. Consistency = professionalism</div></div>
  <div class="info-row"><span class="info-icon">😂</span><div><strong>Meme templates</strong> — create 5 base memes your community can remix and share endlessly</div></div>
  <div class="info-row"><span class="info-icon">📝</span><div><strong>Tagline</strong> — one sentence that captures the vibe. "The internet's dog" style simplicity wins</div></div>
</div>
<div class="step-action"><div class="action-num">🛠️</div><div>Free tools: Canva for graphics, DALL-E or Midjourney for AI-generated art. You don't need a design budget to look great.</div></div>
<div class="step-action"><div class="action-num">📦</div><div>Create a brand kit: logo PNG (transparent), banner 1500x500px, 5 meme templates. Share this with your community so they can create content for you.</div></div>`,
      },
      {
        lesson: "Your Concept",
        title: "Your Token's Story",
        gengarSpeech: "Every great meme coin has a story. Not a whitepaper — a STORY. Something people want to be part of. 👻📖",
        content: `
<p>Narrative is the invisible force that drives buying. Give your holders something to believe in.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🌱</span><div><strong>The origin</strong> — where did your meme come from? Make it personal and authentic. People connect with realness</div></div>
  <div class="info-row"><span class="info-icon">🏔️</span><div><strong>The mission</strong> — even a joke mission works. "We're taking [animal] to the moon" is a narrative</div></div>
  <div class="info-row"><span class="info-icon">🎭</span><div><strong>The character</strong> — give your mascot a personality. Name them, write lore, make them post on Twitter</div></div>
  <div class="info-row"><span class="info-icon">🔮</span><div><strong>The roadmap</strong> — not a technical roadmap, a hype roadmap. "10k holders party", "1M mcap merch drop"</div></div>
</div>
<div class="step-action"><div class="action-num">✍️</div><div>Write your token story in 3 sentences: what it is, why it exists, and what happens if everyone gets on board. Pin this in your Telegram and bio on Twitter.</div></div>`,
      },
      {
        lesson: "Your Concept",
        title: "Validating Your Idea",
        gengarSpeech: "Don't launch blind. A few quick tests can save you weeks of wasted effort. 👻🔍",
        content: `
<p>Before you deploy a single line of code, validate that people actually want this.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🐦</span><div><strong>Twitter test</strong> — post a concept image (no ticker, no CA). See if anyone engages organically</div></div>
  <div class="info-row"><span class="info-icon">💬</span><div><strong>Community feedback</strong> — post in crypto Telegram groups and ask what people think. Count reactions</div></div>
  <div class="info-row"><span class="info-icon">🔍</span><div><strong>Google Trends</strong> — is your meme or concept trending? Momentum is 10x easier to ride than to create</div></div>
  <div class="info-row"><span class="info-icon">👀</span><div><strong>Competitor check</strong> — does a similar token already exist? If so, what's your angle that's different and better?</div></div>
</div>
<div class="step-action"><div class="action-num">📊</div><div>If you get 50 organic reactions/DMs on a concept post before you even launch — you have real demand. That's your green light.</div></div>`,
      },
      {
        lesson: "Your Concept",
        title: "Pre-Launch Hype",
        gengarSpeech: "The best launches are over before they begin. Build so much hype that people are waiting to buy the second you go live. 👻🔥",
        content: `
<p>A cold launch = slow death. A hyped launch = self-sustaining momentum.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">📅</span><div><strong>Set a date</strong> — announce launch 48-72 hours ahead. Specific time builds anticipation</div></div>
  <div class="info-row"><span class="info-icon">🤫</span><div><strong>Tease, don't reveal</strong> — drop clues, blur the logo, build mystery. FOMO starts before launch</div></div>
  <div class="info-row"><span class="info-icon">👥</span><div><strong>Early access group</strong> — create a private Telegram for 20-50 true believers. They are your launch squad</div></div>
  <div class="info-row"><span class="info-icon">🎁</span><div><strong>Launch bonus</strong> — promise something for the first 100 buyers: whitelist spot, airdrop, special role</div></div>
</div>
<div class="step-action"><div class="action-num">🎯</div><div>Goal: have 50+ people actively refreshing their wallets at your launch time. If you have that, your first 30 minutes will write themselves.</div></div>`,
      },
    ],
  },

  // ─────────────────────────────────────────────
  // LESSON 3 — TOKENOMICS
  // ─────────────────────────────────────────────
  {
    name: "Tokenomics",
    icon: "📊",
    steps: [
      {
        lesson: "Tokenomics",
        title: "Supply & Distribution",
        gengarSpeech: "Supply is psychology. A trillion tokens feels cheap, a million feels rare. Use it to your advantage. 👻📊",
        content: `
<p>Your token supply shapes how buyers perceive value. There's no right answer — but there are proven formulas.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">💯</span><div><strong>1 Billion (1B)</strong> — the BSC standard. Easy math, feels right. Most successful tokens use this</div></div>
  <div class="info-row"><span class="info-icon">🔢</span><div><strong>1 Trillion (1T)</strong> — makes each token feel ultra-cheap. Good for "small bag" narrative</div></div>
  <div class="info-row"><span class="info-icon">💎</span><div><strong>21 Million</strong> — Bitcoin-like scarcity. Works if your story leans into scarcity narrative</div></div>
</div>
<div class="stat-row"><span>Recommended dev wallet</span><span class="stat-val">3–5% max</span></div>
<div class="stat-row"><span>Marketing wallet</span><span class="stat-val">5% max</span></div>
<div class="stat-row"><span>Circulating at launch</span><span class="stat-val">90%+ in LP</span></div>
<div class="step-action"><div class="action-num">⚠️</div><div>Never hold more than 5% in any single wallet at launch. Whale wallets are visible on-chain and scare buyers away immediately.</div></div>`,
      },
      {
        lesson: "Tokenomics",
        title: "Tax Strategy",
        gengarSpeech: "Tax is a double-edged sword. Too high and nobody buys. Too low and you fund nothing. Find the sweet spot. 👻",
        content: `
<p>Buy/sell taxes fund your project but punish your community. Balance is everything.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🟢</span><div><strong>0% tax</strong> — most trader-friendly. Recommended for launch. You can add later once you have volume</div></div>
  <div class="info-row"><span class="info-icon">🟡</span><div><strong>1–3% tax</strong> — acceptable. Most traders won't complain. Split between marketing and dev</div></div>
  <div class="info-row"><span class="info-icon">🟠</span><div><strong>4–5% tax</strong> — borderline. Will filter out some buyers. Only use if you have a strong revenue use case</div></div>
  <div class="info-row"><span class="info-icon">🔴</span><div><strong>6%+ tax</strong> — avoid completely. Bots will flag it, traders will pass, and your chart will suffer</div></div>
</div>
<div class="step-action"><div class="action-num">💡</div><div>Pro strategy: launch at 0% tax to maximize early volume and holders. Once you hit 500+ holders, introduce a small 1-2% marketing tax with community vote — this builds trust AND funds growth.</div></div>`,
      },
      {
        lesson: "Tokenomics",
        title: "Liquidity Basics",
        gengarSpeech: "Liquidity is the lifeblood of your token. Too little and every sell tanks the price. Too much and you wasted BNB. 👻💧",
        content: `
<p>Liquidity determines how much slippage buyers experience. Get this wrong and your token is untradeable.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">💧</span><div><strong>What is liquidity?</strong> — the pool of BNB paired with your tokens that enables trading on DEXs</div></div>
  <div class="info-row"><span class="info-icon">📉</span><div><strong>Too little LP</strong> — a 0.1 BNB sell tanks the price 30%. Discourages large buyers</div></div>
  <div class="info-row"><span class="info-icon">📈</span><div><strong>Healthy LP</strong> — large buys barely move the price. Attracts whales and bots</div></div>
</div>
<div class="stat-row"><span>Minimum viable LP</span><span class="stat-val">0.5 BNB</span></div>
<div class="stat-row"><span>Recommended launch LP</span><span class="stat-val">1–3 BNB</span></div>
<div class="stat-row"><span>Serious project LP</span><span class="stat-val">5+ BNB</span></div>
<div class="step-action"><div class="action-num">📌</div><div>On Four.meme, liquidity is added automatically when you buy during launch. The more your community buys at launch, the deeper your liquidity becomes.</div></div>`,
      },
      {
        lesson: "Tokenomics",
        title: "Lock Your LP",
        gengarSpeech: "Locking LP is the single most trust-building thing you can do. No lock means no trust. Period. 👻🔒",
        content: `
<p>LP locking proves you can't rug pull. It's the minimum standard the market expects.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🔒</span><div><strong>What is LP locking?</strong> — using a locker contract to freeze your LP tokens so you can't remove liquidity</div></div>
  <div class="info-row"><span class="info-icon">🛡️</span><div><strong>Mudra Locker</strong> — most popular on BSC. Free to use, widely recognized by traders</div></div>
  <div class="info-row"><span class="info-icon">🏛️</span><div><strong>PinkLock</strong> — alternative with good UI and trust reputation in the BNB ecosystem</div></div>
  <div class="info-row"><span class="info-icon">🔥</span><div><strong>Burn LP</strong> — the nuclear option. Send LP tokens to a dead address. Permanent but maximum trust signal</div></div>
</div>
<div class="stat-row"><span>Minimum lock duration</span><span class="stat-val">6 months</span></div>
<div class="stat-row"><span>Recommended lock</span><span class="stat-val">1 year</span></div>
<div class="stat-row"><span>Best trust signal</span><span class="stat-val">Burn LP</span></div>
<div class="step-action"><div class="action-num">📢</div><div>Once locked, post the lock transaction link in your Telegram and pin it. Share it every time someone asks "is this safe?" — it answers the question automatically.</div></div>`,
      },
      {
        lesson: "Tokenomics",
        title: "Token Burning",
        gengarSpeech: "Burning tokens is like removing chairs from a game of musical chairs. Less supply, same demand = higher price per token. 👻🔥",
        content: `
<p>Token burns reduce circulating supply and create a deflationary narrative that drives buying.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🔥</span><div><strong>Manual burns</strong> — send tokens to a dead wallet. Announce it publicly for maximum hype</div></div>
  <div class="info-row"><span class="info-icon">⚙️</span><div><strong>Automatic burns</strong> — built into the contract. Every transaction burns a % of tokens</div></div>
  <div class="info-row"><span class="info-icon">📊</span><div><strong>Burn milestones</strong> — promise burns at holder milestones: "1000 holders = 5% burn". Creates targets</div></div>
  <div class="info-row"><span class="info-icon">🎉</span><div><strong>Burn events</strong> — community votes on when to burn. Participation drives engagement and price</div></div>
</div>
<div class="step-action"><div class="action-num">💡</div><div>Burn announcements reliably cause price spikes. Schedule them strategically — not during dumps, but during consolidation phases to reignite momentum.</div></div>`,
      },
      {
        lesson: "Tokenomics",
        title: "Anti-Whale Tactics",
        gengarSpeech: "One whale can make you — or destroy you. Control the narrative before they control your chart. 👻🐋",
        content: `
<p>Whale wallets holding large percentages can manipulate your chart and destroy community trust.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🛡️</span><div><strong>Max wallet limit</strong> — cap wallets at 1-2% of supply at launch to prevent concentration</div></div>
  <div class="info-row"><span class="info-icon">⏱️</span><div><strong>Max transaction limit</strong> — limit single buys to 0.5% of supply to prevent sniper domination</div></div>
  <div class="info-row"><span class="info-icon">🤝</span><div><strong>Whitelist early buyers</strong> — reward community members with priority access, not anonymous snipers</div></div>
  <div class="info-row"><span class="info-icon">👁️</span><div><strong>Monitor on-chain</strong> — watch BSCScan for large wallet accumulation. Reach out to big holders directly</div></div>
</div>
<div class="step-action"><div class="action-num">⚖️</div><div>Some whale involvement is good — they provide liquidity and credibility. The key is ensuring no single wallet holds more than 3% of supply long-term.</div></div>`,
      },
    ],
  },

  // ─────────────────────────────────────────────
  // LESSON 4 — LAUNCH DAY
  // ─────────────────────────────────────────────
  {
    name: "Launch Day",
    icon: "🚀",
    steps: [
      {
        lesson: "Launch Day",
        title: "Pre-Launch Checklist",
        gengarSpeech: "Preparation is what separates a 100x launch from a dead chart. Do NOT skip any of these. 👻📋",
        content: `
<p>The 24 hours before launch are just as important as launch itself. Preparation creates momentum.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">✅</span><div><strong>Community ready</strong> — at least 50 people in your Telegram who know the launch time</div></div>
  <div class="info-row"><span class="info-icon">✅</span><div><strong>Twitter/X account live</strong> — 3–5 teaser posts already published before launch</div></div>
  <div class="info-row"><span class="info-icon">✅</span><div><strong>Wallet funded</strong> — enough BNB for gas fees AND your initial buy</div></div>
  <div class="info-row"><span class="info-icon">✅</span><div><strong>Logo and description ready</strong> — copy-paste ready for Four.meme. Don't type during launch</div></div>
  <div class="info-row"><span class="info-icon">✅</span><div><strong>Announcement drafted</strong> — contract address tweet ready to post the second you launch</div></div>
  <div class="info-row"><span class="info-icon">✅</span><div><strong>LP locker bookmarked</strong> — Mudra or PinkLock open in a tab. Lock within 5 minutes of launch</div></div>
</div>
<div class="step-action"><div class="action-num">⏰</div><div>Set your launch time during peak BSC hours: <strong>14:00–20:00 UTC</strong>. Most traders are online during this window.</div></div>`,
      },
      {
        lesson: "Launch Day",
        title: "Launching on Four.meme",
        gengarSpeech: "Four.meme is the easiest no-code launcher on BNB Chain. But speed matters — every second counts at launch. 👻🚀",
        content: `
<p>Four.meme handles the smart contract for you. Your job is to fill in the details and hit launch.</p>
<div class="step-action"><div class="action-num">1</div><div>Go to <strong>four.meme</strong>, connect your MetaMask or Trust Wallet on BNB Chain</div></div>
<div class="step-action"><div class="action-num">2</div><div>Click <strong>"Create Token"</strong> — enter name, ticker ($YOURTOKEN), and paste your description</div></div>
<div class="step-action"><div class="action-num">3</div><div>Upload your logo image — square format, min 500x500px. PNG with transparent background preferred</div></div>
<div class="step-action"><div class="action-num">4</div><div>Set your initial buy. This seeds the liquidity. Start with at least 0.5 BNB for credibility</div></div>
<div class="step-action"><div class="action-num">5</div><div>Confirm in wallet — pay attention to gas. Don't set gas too low or the tx will fail</div></div>
<div class="step-action"><div class="action-num">6</div><div>Once confirmed, immediately share the Four.meme link in Telegram and post the CA on Twitter</div></div>
<div class="info-card">
  <div class="info-row"><span class="info-icon">⚡</span><div>The faster you get the CA out, the more organic attention you capture. Every minute of delay loses buyers.</div></div>
</div>`,
      },
      {
        lesson: "Launch Day",
        title: "The First 30 Minutes",
        gengarSpeech: "The first 30 minutes will define your entire token's trajectory. Stay calm, stay active, stay loud. 👻⏱️",
        content: `
<p>Launch day is a sprint. The opening window sets the tone — price psychology is formed in the first candles.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🟢</span><div><strong>0–5 min</strong> — your pre-launch community buys. Post CA everywhere simultaneously</div></div>
  <div class="info-row"><span class="info-icon">📡</span><div><strong>5–10 min</strong> — lock LP immediately. Post proof in Telegram. Update Dexscreener profile</div></div>
  <div class="info-row"><span class="info-icon">🐦</span><div><strong>10–20 min</strong> — tweet every 5 minutes. Respond to all comments. Create early hype loop</div></div>
  <div class="info-row"><span class="info-icon">💬</span><div><strong>20–30 min</strong> — keep Telegram active. Anti-FUD responses ready. Celebrate every new holder</div></div>
</div>
<div class="stat-row"><span>Target: first 30 min holders</span><span class="stat-val">50+</span></div>
<div class="stat-row"><span>Target: first 30 min volume</span><span class="stat-val">5+ BNB</span></div>
<div class="step-action"><div class="action-num">🧠</div><div>Have 2 people on Telegram moderation during launch. You cannot manage the chat AND trade AND tweet alone. Delegate.</div></div>`,
      },
      {
        lesson: "Launch Day",
        title: "Handling Your First Dip",
        gengarSpeech: "Every token dips after launch. It's not a failure — it's a shakeout. How you handle it determines everything. 👻📉",
        content: `
<p>Early sellers are testing your community's conviction. Your response to the first dip sets the culture.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">📉</span><div><strong>Why dips happen</strong> — early buyers take quick profits. Snipers flip. Bots exit. It's normal and expected</div></div>
  <div class="info-row"><span class="info-icon">💬</span><div><strong>What to say</strong> — "Paper hands shaking out, diamond hands loading 💎" Keep energy HIGH, not defensive</div></div>
  <div class="info-row"><span class="info-icon">🔥</span><div><strong>What to do</strong> — buy the dip yourself (visibly). Shows confidence. Nothing kills FUD like the dev buying</div></div>
  <div class="info-row"><span class="info-icon">📢</span><div><strong>Announce a milestone</strong> — use the dip moment to reveal the next catalyst. "100 holders and we release the meme pack"</div></div>
</div>
<div class="step-action"><div class="action-num">🚫</div><div>Never delete messages or ban people for selling. It creates distrust and goes viral for the wrong reasons.</div></div>
<div class="step-action"><div class="action-num">💪</div><div>Tokens that survive the first dip with active community engagement almost always recover stronger.</div></div>`,
      },
      {
        lesson: "Launch Day",
        title: "Building Post-Launch Momentum",
        gengarSpeech: "Launch day is exciting. Day 2 is where most projects go quiet. Don't be that project. 👻📅",
        content: `
<p>The hours and days after launch are when most tokens lose steam. Have a plan ready.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">📌</span><div><strong>Pin your CA everywhere</strong> — update every profile bio, Telegram description, Twitter header</div></div>
  <div class="info-row"><span class="info-icon">📊</span><div><strong>Submit to Dexscreener</strong> — add logo, social links, website. Incomplete profiles lose trust fast</div></div>
  <div class="info-row"><span class="info-icon">🎯</span><div><strong>Holder milestones</strong> — "100 holders = first meme drop". Small goals keep energy alive between pumps</div></div>
  <div class="info-row"><span class="info-icon">🤝</span><div><strong>Raid other communities</strong> — share your token in related Telegram groups (politely). Quality > spam</div></div>
</div>
<div class="step-action"><div class="action-num">📅</div><div>Create a 7-day post-launch plan before you launch. Day 1: LP lock announcement. Day 2: meme drop. Day 3: first raid. Day 4: Dexscreener update...</div></div>`,
      },
      {
        lesson: "Launch Day",
        title: "End of Day 1 Review",
        gengarSpeech: "After day 1, be honest with yourself. What worked, what flopped, what do you do tomorrow? Data over emotion. 👻📝",
        content: `
<p>Review your metrics at the end of day 1. This becomes your weekly ritual.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">📊</span><div><strong>Holder count</strong> — is it growing, flat, or dropping? Growth = momentum. Flat = need a catalyst</div></div>
  <div class="info-row"><span class="info-icon">💰</span><div><strong>Volume</strong> — daily volume is the heartbeat of your token. Under 1 BNB/day = danger zone</div></div>
  <div class="info-row"><span class="info-icon">💬</span><div><strong>Telegram activity</strong> — messages per hour. Active chat = alive project. Silent chat = red flag</div></div>
  <div class="info-row"><span class="info-icon">🐦</span><div><strong>Twitter impressions</strong> — are people sharing your content? Organic reshares are the metric that matters</div></div>
</div>
<div class="stat-row"><span>Healthy Day 1 holders</span><span class="stat-val">50–200</span></div>
<div class="stat-row"><span>Healthy Day 1 volume</span><span class="stat-val">3–15 BNB</span></div>
<div class="step-action"><div class="action-num">🔄</div><div>Use the review to set tomorrow's priorities. Always have 1 planned action for the next day — the community needs to know something is coming.</div></div>`,
      },
    ],
  },

  // ─────────────────────────────────────────────
  // LESSON 5 — COMMUNITY
  // ─────────────────────────────────────────────
  {
    name: "Community",
    icon: "👥",
    steps: [
      {
        lesson: "Community",
        title: "Building Your Core Team",
        gengarSpeech: "Solo founders almost always fail. Build a small team before you launch — your future depends on it. 👻🤝",
        content: `
<p>A strong core team multiplies your output. Each role covers a different front of your campaign.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">👑</span><div><strong>Founder/Dev</strong> — you. Make decisions, own the vision, be the face when needed</div></div>
  <div class="info-row"><span class="info-icon">🎨</span><div><strong>Meme creator</strong> — produces daily content. The engine of organic reach. Treat this role with priority</div></div>
  <div class="info-row"><span class="info-icon">💬</span><div><strong>Community manager</strong> — runs Telegram. Online 6+ hours daily, keeps energy high, handles FUD</div></div>
  <div class="info-row"><span class="info-icon">📡</span><div><strong>Twitter/X lead</strong> — posts 3-5x daily, engages with influencers, monitors mentions and trends</div></div>
</div>
<div class="step-action"><div class="action-num">💡</div><div>Can't find team members? Recruit from your early community. Your most active Telegram members often want a role — give them responsibility and they'll deliver.</div></div>`,
      },
      {
        lesson: "Community",
        title: "Telegram Strategy",
        gengarSpeech: "Telegram is your city hall, your bar, and your news station all in one. Treat it that way. 👻💬",
        content: `
<p>Your Telegram group is the pulse of your token. A dead Telegram = dead token.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">📌</span><div><strong>Pinned messages</strong> — CA, LP lock proof, Dexscreener link. Newcomers should find all key info instantly</div></div>
  <div class="info-row"><span class="info-icon">🤖</span><div><strong>Bots</strong> — Rose bot for buy alerts, Combot for anti-spam. Automate the basics so humans can focus on fun</div></div>
  <div class="info-row"><span class="info-icon">🎉</span><div><strong>Rituals</strong> — daily "gm" post, weekly holder leaderboard, hourly buy celebration. Consistency = culture</div></div>
  <div class="info-row"><span class="info-icon">🛡️</span><div><strong>Anti-FUD protocol</strong> — don't argue, answer with facts and links. Ban only for scam links, not for price complaints</div></div>
</div>
<div class="step-action"><div class="action-num">🔑</div><div>The golden rule: <strong>never let the chat go silent for 6+ hours</strong>. If nothing is happening, create a discussion: "What's your price target? Drop your bags 📊"</div></div>`,
      },
      {
        lesson: "Community",
        title: "Twitter/X Playbook",
        gengarSpeech: "Twitter is where meme coins live and die. Master it and your token becomes impossible to ignore. 👻🐦",
        content: `
<p>Twitter/X is the primary distribution channel for meme coins in 2024. Consistency beats virality.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🌅</span><div><strong>Morning post</strong> — daily price/holder update with a meme. Sets tone for the day</div></div>
  <div class="info-row"><span class="info-icon">🔁</span><div><strong>Reply to trending crypto tweets</strong> — get your mascot into viral threads. One reply can drive 100 new followers</div></div>
  <div class="info-row"><span class="info-icon">🎯</span><div><strong>Use trending hashtags</strong> — #BSC, #BNBChain, #memeseason, #100x. Stay current with what's trending</div></div>
  <div class="info-row"><span class="info-icon">🤝</span><div><strong>Quote-tweet other projects</strong> — support others and they'll support you. Cross-promotion is free reach</div></div>
</div>
<div class="stat-row"><span>Minimum posts per day</span><span class="stat-val">3</span></div>
<div class="stat-row"><span>Optimal posts per day</span><span class="stat-val">5–8</span></div>
<div class="step-action"><div class="action-num">📅</div><div>Batch-create content on Sunday for the week ahead. Keep a folder of meme templates so you can react to trends within 30 minutes.</div></div>`,
      },
      {
        lesson: "Community",
        title: "Rewarding HODLers",
        gengarSpeech: "The people who stay during the dips are your real community. Make them feel like VIPs. 👻💎",
        content: `
<p>Retention is harder than acquisition. Rewarding loyalty turns holders into long-term believers.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🏆</span><div><strong>Holder leaderboard</strong> — weekly top 10 holders leaderboard posted publicly. Everyone wants to be on it</div></div>
  <div class="info-row"><span class="info-icon">🎁</span><div><strong>Airdrop to holders</strong> — surprise airdrops to wallets that held through a dip. "Diamond hands rewarded"</div></div>
  <div class="info-row"><span class="info-icon">🌟</span><div><strong>Special roles</strong> — "Diamond Holder", "OG", "Whale" roles in Telegram with exclusive channels</div></div>
  <div class="info-row"><span class="info-icon">🗳️</span><div><strong>Voting rights</strong> — let big holders vote on next marketing spend, next burn date, next milestone</div></div>
</div>
<div class="step-action"><div class="action-num">💡</div><div>Run a "longest HODLer" competition monthly. Screenshot wallets on Day 1 and check at Day 30. The top 10 who never sold get a special reward. This creates a no-sell culture.</div></div>`,
      },
      {
        lesson: "Community",
        title: "Running Campaigns",
        gengarSpeech: "Campaigns are coordinated attacks on the algorithm. One person posting is noise. 200 people posting simultaneously is a trend. 👻",
        content: `
<p>Coordinated campaigns give your community a shared goal and flood social platforms simultaneously.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🎯</span><div><strong>Twitter raiding</strong> — coordinate 50+ members to comment on a viral tweet simultaneously. Gets noticed</div></div>
  <div class="info-row"><span class="info-icon">📸</span><div><strong>Meme contests</strong> — community submits memes, best one wins tokens. Generates endless free content</div></div>
  <div class="info-row"><span class="info-icon">🤳</span><div><strong>Social proof challenge</strong> — "post your bag screenshot with #[YOURTICKER] for an airdrop chance"</div></div>
  <div class="info-row"><span class="info-icon">🔔</span><div><strong>Trending push</strong> — coordinate all members to search your ticker simultaneously. Pushes you into trending</div></div>
</div>
<div class="step-action"><div class="action-num">📣</div><div>Announce campaigns with a countdown in Telegram. Build anticipation. "In 2 hours we're raiding this tweet together — get ready 💪" The buildup is half the fun.</div></div>`,
      },
      {
        lesson: "Community",
        title: "Anti-Rug Culture",
        gengarSpeech: "In a world full of rug pulls, being genuinely trustworthy is a superpower. Use it. 👻🛡️",
        content: `
<p>Building a reputation as a trustworthy project is your strongest long-term asset.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🔍</span><div><strong>Radical transparency</strong> — post your wallet address publicly. Let holders track your holdings on-chain</div></div>
  <div class="info-row"><span class="info-icon">🎙️</span><div><strong>Regular voice calls</strong> — weekly AMA in Telegram. Seeing the dev's voice kills most rug pull rumors instantly</div></div>
  <div class="info-row"><span class="info-icon">📜</span><div><strong>Audit your contract</strong> — even a basic automated audit from RugDoc adds credibility for free</div></div>
  <div class="info-row"><span class="info-icon">🤝</span><div><strong>Deliver on promises</strong> — every missed milestone damages trust 10x more than it would have helped</div></div>
</div>
<div class="step-action"><div class="action-num">⭐</div><div>Your reputation follows you across all your projects. Build it carefully. The meme coin space is small — people remember who delivered and who disappeared.</div></div>`,
      },
    ],
  },

  // ─────────────────────────────────────────────
  // LESSON 6 — VISIBILITY
  // ─────────────────────────────────────────────
  {
    name: "Visibility",
    icon: "📡",
    steps: [
      {
        lesson: "Visibility",
        title: "Dexscreener Setup",
        gengarSpeech: "Dexscreener is the first place traders check. If your profile looks incomplete, they move on in 3 seconds. 👻",
        content: `
<p>A complete Dexscreener profile is non-negotiable. It's the de facto front page for your token.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🖼️</span><div><strong>Logo</strong> — upload your token logo. Blank logos scream unfinished or scam</div></div>
  <div class="info-row"><span class="info-icon">🔗</span><div><strong>Social links</strong> — add Twitter, Telegram, and website. All three. Missing links lose trust</div></div>
  <div class="info-row"><span class="info-icon">📝</span><div><strong>Description</strong> — short, punchy, no typos. This is your elevator pitch to every potential buyer</div></div>
  <div class="info-row"><span class="info-icon">🔒</span><div><strong>LP lock badge</strong> — verified lock shows up as a badge. This alone converts skeptics into buyers</div></div>
</div>
<div class="step-action"><div class="action-num">⏱️</div><div>Complete your Dexscreener profile within the first 10 minutes of launch. Before you celebrate, before you tweet — do this first.</div></div>`,
      },
      {
        lesson: "Visibility",
        title: "CoinGecko & CMC",
        gengarSpeech: "Getting listed on CoinGecko is a trust signal that unlocks a whole new tier of buyers. Don't sleep on this. 👻📈",
        content: `
<p>CoinGecko and CoinMarketCap listings dramatically expand your token's visibility and credibility.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🦎</span><div><strong>CoinGecko</strong> — submit via coingecko.com/en/coins/add. Requires 2+ weeks of volume history and social presence</div></div>
  <div class="info-row"><span class="info-icon">📊</span><div><strong>CoinMarketCap</strong> — submit via coinmarketcap.com/request. Higher bar, requires more volume, but bigger audience</div></div>
  <div class="info-row"><span class="info-icon">✅</span><div><strong>Requirements</strong> — active website, active Twitter, active Telegram, 30+ days of trading history</div></div>
  <div class="info-row"><span class="info-icon">⏳</span><div><strong>Timeline</strong> — CG typically 2-4 weeks after submission. CMC 4-6 weeks. Apply early</div></div>
</div>
<div class="step-action"><div class="action-num">🎯</div><div>When your CoinGecko listing goes live, run a coordinated announcement campaign. This is a major trust milestone — treat it like a second launch event.</div></div>`,
      },
      {
        lesson: "Visibility",
        title: "Influencer Outreach",
        gengarSpeech: "The right influencer can 10x your holders overnight. The wrong one can destroy your credibility. Choose wisely. 👻🎙️",
        content: `
<p>Influencer marketing is the fastest growth lever in meme coins — but quality beats quantity every time.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🎯</span><div><strong>Micro-influencers</strong> — 5k-50k followers in crypto niche. Higher engagement, more trust, more affordable</div></div>
  <div class="info-row"><span class="info-icon">📊</span><div><strong>Verify engagement</strong> — check like/comment ratio vs follower count. 100k followers with 10 likes = bot audience</div></div>
  <div class="info-row"><span class="info-icon">🤝</span><div><strong>Pitch smart</strong> — lead with what makes your token special, not with money. Good influencers care about their reputation</div></div>
  <div class="info-row"><span class="info-icon">📋</span><div><strong>Track results</strong> — ask influencers to use a referral link. Measure actual buys vs price spikes</div></div>
</div>
<div class="step-action"><div class="action-num">⚠️</div><div>Avoid KOLs (Key Opinion Leaders) who only work for guaranteed pay-to-pump arrangements. These damage trust and are increasingly transparent to experienced traders.</div></div>`,
      },
      {
        lesson: "Visibility",
        title: "Trending Tactics",
        gengarSpeech: "Being on a trending list is worth more than a paid ad. It tells the whole market: something is happening here. 👻🔥",
        content: `
<p>Trending on Dextools, Dexscreener and CoinGecko hot pages is the most powerful free growth hack.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">📈</span><div><strong>Dextools trending</strong> — driven by volume and number of unique buyers. Coordinate buys to hit the list</div></div>
  <div class="info-row"><span class="info-icon">🔥</span><div><strong>CoinGecko trending</strong> — based on search volume and visits. Organize a search campaign: everyone Google your ticker at the same time</div></div>
  <div class="info-row"><span class="info-icon">🚀</span><div><strong>Four.meme trending</strong> — most viewed tokens get featured. Drive link clicks from Telegram and Twitter</div></div>
  <div class="info-row"><span class="info-icon">🤝</span><div><strong>Cross-post to viral threads</strong> — when there's trending crypto news, reply with your project. Ride the wave</div></div>
</div>
<div class="step-action"><div class="action-num">🗓️</div><div>Plan a "trending day" each week: coordinate buys, searches, and social posts all in a 2-hour window. The algorithm rewards concentrated activity over scattered activity.</div></div>`,
      },
      {
        lesson: "Visibility",
        title: "Cross-Community Raids",
        gengarSpeech: "Your next 500 holders are already in other Telegram groups. You just need to introduce yourself. 👻🎯",
        content: `
<p>Raiding is the art of getting in front of other communities in a way they actually appreciate.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">✅</span><div><strong>Do</strong> — introduce your project with a compelling pitch, acknowledge the other community, engage genuinely</div></div>
  <div class="info-row"><span class="info-icon">🚫</span><div><strong>Don't</strong> — spam, mass-post the same message, or show up only to promote. This gets you banned everywhere</div></div>
  <div class="info-row"><span class="info-icon">🎯</span><div><strong>Target</strong> — similar-sized communities in the same niche. A dog meme coin raids other dog communities, not DeFi groups</div></div>
  <div class="info-row"><span class="info-icon">🤝</span><div><strong>Mutual raids</strong> — propose a mutual raid where both communities promote each other. Win-win and builds relationships</div></div>
</div>
<div class="step-action"><div class="action-num">📊</div><div>Track which groups convert best. Quality community raids in niche groups consistently outperform generic BSC promotion channels.</div></div>`,
      },
      {
        lesson: "Visibility",
        title: "Press & Media",
        gengarSpeech: "A single article in a crypto publication can bring in buyers who would never find you on Telegram. Go get press. 👻📰",
        content: `
<p>Earned media coverage adds legitimacy and reaches audiences completely outside your current funnel.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">📰</span><div><strong>Target publications</strong> — CoinTelegraph, BeInCrypto, CryptoSlate, BSCNews. Start with smaller ones and work up</div></div>
  <div class="info-row"><span class="info-icon">✍️</span><div><strong>Press release</strong> — write a punchy 300-word press release. Focus on what's unique about your project, not the technical details</div></div>
  <div class="info-row"><span class="info-icon">🤝</span><div><strong>Build relationships</strong> — follow and engage with crypto journalists on Twitter. Don't just DM them asking for coverage</div></div>
  <div class="info-row"><span class="info-icon">📊</span><div><strong>News hooks</strong> — tie your announcement to trending news: "New meme coin launches amid [trending event]"</div></div>
</div>
<div class="step-action"><div class="action-num">💡</div><div>YouTube crypto channels are often more impactful than written press. Find channels with 10k-100k subscribers that cover BSC tokens and pitch them a review.</div></div>`,
      },
    ],
  },

  // ─────────────────────────────────────────────
  // LESSON 7 — LONG-TERM
  // ─────────────────────────────────────────────
  {
    name: "Long-Term",
    icon: "💎",
    steps: [
      {
        lesson: "Long-Term",
        title: "Sustaining Momentum",
        gengarSpeech: "The hardest part isn't launching. It's still being here 3 months later when most projects are dead. 👻📅",
        content: `
<p>Long-term survival requires a constant pipeline of catalysts — events that reignite excitement on schedule.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">📅</span><div><strong>Event calendar</strong> — plan monthly catalysts: burns, AMAs, partnerships, meme contests, surprise airdrops</div></div>
  <div class="info-row"><span class="info-icon">🔄</span><div><strong>Version 2.0 narrative</strong> — after 3 months, "relaunch" with new branding, new goals, new energy</div></div>
  <div class="info-row"><span class="info-icon">📊</span><div><strong>Weekly updates</strong> — post holder count, volume, milestones every Monday. Creates accountability and FOMO</div></div>
  <div class="info-row"><span class="info-icon">🌊</span><div><strong>Ride the meta</strong> — when dog coins are trending, lean into dog content. When AI coins trend, find your AI angle</div></div>
</div>
<div class="step-action"><div class="action-num">📌</div><div>Create a 90-day event calendar before you launch. If you know what's happening 3 months out, you can tease it from day 1 and build anticipation in advance.</div></div>`,
      },
      {
        lesson: "Long-Term",
        title: "Building Real Utility",
        gengarSpeech: "Pure meme coins eventually need more to keep holders. Even a simple use case can reset your entire narrative. 👻⚙️",
        content: `
<p>Adding utility doesn't require a full product. Even simple features can dramatically extend your project's life.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🎮</span><div><strong>Simple games</strong> — a Telegram mini-game where you earn tokens. Low cost to build, high engagement</div></div>
  <div class="info-row"><span class="info-icon">🗳️</span><div><strong>Governance voting</strong> — holders vote on decisions using their tokens. Creates utility and community ownership</div></div>
  <div class="info-row"><span class="info-icon">🛍️</span><div><strong>Merch store</strong> — sell t-shirts, hats, stickers. Real-world presence builds legitimacy</div></div>
  <div class="info-row"><span class="info-icon">🤝</span><div><strong>Staking</strong> — let holders lock tokens for rewards. Reduces sell pressure and creates passive income narrative</div></div>
</div>
<div class="step-action"><div class="action-num">⚖️</div><div>Start with the simplest utility possible. A meme contest where winners get tokens is utility. A governance poll is utility. You don't need a DApp on day one.</div></div>`,
      },
      {
        lesson: "Long-Term",
        title: "Partnership Strategy",
        gengarSpeech: "No meme coin is an island. The right partnership can double your community overnight. 👻🤝",
        content: `
<p>Strategic partnerships create mutual value, reach new audiences, and add credibility to your project.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🔗</span><div><strong>Same-chain projects</strong> — partner with other BSC tokens for cross-promotions and mutual raids</div></div>
  <div class="info-row"><span class="info-icon">🎮</span><div><strong>Gaming platforms</strong> — integrate your token as in-game currency for small BSC games. Easy win</div></div>
  <div class="info-row"><span class="info-icon">🎨</span><div><strong>NFT projects</strong> — collaborate on a limited NFT collection. Merges two communities instantly</div></div>
  <div class="info-row"><span class="info-icon">🏪</span><div><strong>Brands/IRL</strong> — even small local businesses accepting your token as payment creates major PR</div></div>
</div>
<div class="step-action"><div class="action-num">📧</div><div>Reach out with value first: "We'll promote your project to our community" before asking for anything. The best partnerships start with generosity.</div></div>`,
      },
      {
        lesson: "Long-Term",
        title: "Bear Market Survival",
        gengarSpeech: "Bears don't kill meme coins. Abandonment does. The projects that build during the bear market are the ones that explode in the bull. 👻🐻",
        content: `
<p>When the market dumps, most founders disappear. This is actually your biggest opportunity.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🔨</span><div><strong>Build during down periods</strong> — update your website, improve branding, build utility while others sleep</div></div>
  <div class="info-row"><span class="info-icon">👥</span><div><strong>Consolidate your core</strong> — bear markets reveal your true community. Smaller but loyal is better than large but fragile</div></div>
  <div class="info-row"><span class="info-icon">📊</span><div><strong>Maintain visibility</strong> — keep posting even when nobody reacts. Consistency through the bear creates credibility in the bull</div></div>
  <div class="info-row"><span class="info-icon">🎯</span><div><strong>Lower cost of growth</strong> — influencers, partnerships, and promotions are cheaper in bear markets. Lock in deals now</div></div>
</div>
<div class="step-action"><div class="action-num">💎</div><div>The meme coins that survived the 2022 bear market and came back in 2023-2024 all had one thing in common: the dev never stopped posting. Never stop posting.</div></div>`,
      },
      {
        lesson: "Long-Term",
        title: "Community Retention",
        gengarSpeech: "Acquiring a holder costs 10x more than keeping one. Your retention strategy is your most valuable asset. 👻🔑",
        content: `
<p>Long-term success is built on retention, not acquisition. Keep the people you already have energized.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🎭</span><div><strong>Community lore</strong> — create a shared history. "Remember when we did the first 10x?" Nostalgia bonds communities</div></div>
  <div class="info-row"><span class="info-icon">🏆</span><div><strong>OG recognition</strong> — regularly celebrate your earliest holders. They are your most powerful advocates</div></div>
  <div class="info-row"><span class="info-icon">🎁</span><div><strong>Surprise rewards</strong> — unexpected airdrops to random holders. Unpredictable rewards create addictive engagement</div></div>
  <div class="info-row"><span class="info-icon">🔮</span><div><strong>Exclusive insider info</strong> — give long-term holders early access to news. Makes them feel special and prevents exodus before catalysts</div></div>
</div>
<div class="step-action"><div class="action-num">📊</div><div>Check your holder count weekly. If it's dropping, you have a retention problem, not a marketing problem. Fix the leak before filling the bucket.</div></div>`,
      },
      {
        lesson: "Long-Term",
        title: "The 1-Year Plan",
        gengarSpeech: "Thinking in years while others think in days is your biggest advantage. Most founders quit in month 2. Don't be most founders. 👻📆",
        content: `
<p>Projects with a clear 12-month vision attract serious holders and survive market cycles that kill others.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🌱</span><div><strong>Month 1–3</strong> — survive and stabilize. Get to 1000 holders, CoinGecko listing, active community</div></div>
  <div class="info-row"><span class="info-icon">📈</span><div><strong>Month 4–6</strong> — grow strategically. First partnership, first utility feature, first major rally</div></div>
  <div class="info-row"><span class="info-icon">🚀</span><div><strong>Month 7–9</strong> — scale your reach. CEX interest, press coverage, influencer campaigns</div></div>
  <div class="info-row"><span class="info-icon">🏆</span><div><strong>Month 10–12</strong> — consolidate and expand. V2 launch, major partnership, community milestone celebration</div></div>
</div>
<div class="step-action"><div class="action-num">✍️</div><div>Write your 1-year plan and share it publicly with your community. It creates accountability, inspires confidence, and gives holders a reason to stay for the whole journey.</div></div>`,
      },
    ],
  },

  // ─────────────────────────────────────────────
  // LESSON 8 — ADVANCED
  // ─────────────────────────────────────────────
  {
    name: "Advanced",
    icon: "⚡",
    steps: [
      {
        lesson: "Advanced",
        title: "CEX Listing Prep",
        gengarSpeech: "A CEX listing is the ultimate legitimacy signal. The day you hit a real exchange, your project enters a different league. 👻🏛️",
        content: `
<p>Getting listed on a centralized exchange (CEX) exponentially expands your potential buyer base.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">📋</span><div><strong>Requirements</strong> — most CEXs require 3000+ holders, consistent volume, and a completed KYC for the team</div></div>
  <div class="info-row"><span class="info-icon">🎯</span><div><strong>Start small</strong> — target tier-3 exchanges first: MEXC, BitMart, Gate.io. Build track record then aim for Binance</div></div>
  <div class="info-row"><span class="info-icon">💰</span><div><strong>Listing fees</strong> — range from $0 (organic listing) to $50k+. Most CEXs list organically if you have enough community demand</div></div>
  <div class="info-row"><span class="info-icon">📊</span><div><strong>Drive demand</strong> — ask your community to fill out "listing request" forms on exchanges. Volume of requests matters</div></div>
</div>
<div class="step-action"><div class="action-num">🎯</div><div>Create a "CEX Campaign": coordinate your community to simultaneously request your token on MEXC, Gate.io, and BitMart. This organic demand is the strongest listing application you can send.</div></div>`,
      },
      {
        lesson: "Advanced",
        title: "Multi-Chain Expansion",
        gengarSpeech: "One chain is one market. Two chains is two markets. The best meme coins go where the new money is. 👻🌐",
        content: `
<p>Expanding to multiple blockchains multiplies your potential buyer base and creates new momentum events.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🔵</span><div><strong>Base</strong> — Coinbase's L2. Exploding user base, massive retail adoption, home of new meme coins in 2024</div></div>
  <div class="info-row"><span class="info-icon">🟣</span><div><strong>Solana</strong> — ultra-fast, ultra-cheap. Huge meme coin culture. Essential for viral meme coin cycles</div></div>
  <div class="info-row"><span class="info-icon">🔷</span><div><strong>Ethereum</strong> — prestige chain. Higher gas, but "ETH token" still carries more legitimacy to some buyers</div></div>
  <div class="info-row"><span class="info-icon">🌉</span><div><strong>Bridge strategy</strong> — use LayerZero or Multichain bridge to allow holders to move between chains</div></div>
</div>
<div class="step-action"><div class="action-num">⚠️</div><div>Don't expand to a new chain until your original chain is stable. Each chain deployment is a new launch event — treat it seriously and build hype in advance.</div></div>`,
      },
      {
        lesson: "Advanced",
        title: "NFT & Merch Strategy",
        gengarSpeech: "NFTs and merch turn digital holders into physical brand ambassadors. Someone wearing your hoodie is a walking billboard. 👻🎨",
        content: `
<p>Physical and digital collectibles create community ownership, scarcity, and real-world visibility.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🖼️</span><div><strong>NFT collection</strong> — 100-1000 unique pieces. Holders get special Telegram roles and governance rights</div></div>
  <div class="info-row"><span class="info-icon">👕</span><div><strong>Merch store</strong> — Shopify store with t-shirts, hoodies, mugs. Accept payment in your token for extra utility</div></div>
  <div class="info-row"><span class="info-icon">🎁</span><div><strong>NFT airdrops</strong> — airdrop limited NFTs to your top holders. Creates FOMO and rewards loyalty simultaneously</div></div>
  <div class="info-row"><span class="info-icon">🎨</span><div><strong>Community art</strong> — run a community art contest. Winner's art becomes official merch. Win-win</div></div>
</div>
<div class="step-action"><div class="action-num">💡</div><div>Tools: OpenSea (NFT minting), Printful (print-on-demand merch with no inventory). You can launch both within a weekend with zero upfront cost.</div></div>`,
      },
      {
        lesson: "Advanced",
        title: "DAO & Governance",
        gengarSpeech: "The most resilient communities are the ones where holders feel they OWN the project. Give them that ownership. 👻🗳️",
        content: `
<p>A DAO (Decentralized Autonomous Organization) transforms your community from spectators into stakeholders.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">🗳️</span><div><strong>Snapshot.org</strong> — free governance voting tool. Token holders vote on decisions weighted by their bag size</div></div>
  <div class="info-row"><span class="info-icon">📋</span><div><strong>What to vote on</strong> — marketing spend allocation, next burn event, new partnerships, charity donations</div></div>
  <div class="info-row"><span class="info-icon">🏛️</span><div><strong>Treasury</strong> — create a community treasury wallet. All marketing tax goes here, community votes on how to spend it</div></div>
  <div class="info-row"><span class="info-icon">🔐</span><div><strong>Multi-sig</strong> — use a Gnosis Safe multi-signature wallet for the treasury. No single person can drain it</div></div>
</div>
<div class="step-action"><div class="action-num">⭐</div><div>Even symbolic governance (polls in Telegram) dramatically increases community investment in outcomes. Start simple before going fully on-chain.</div></div>`,
      },
      {
        lesson: "Advanced",
        title: "Tokenomics V2",
        gengarSpeech: "When your original tokenomics stop serving you, don't be afraid to upgrade. Evolution is strength, not weakness. 👻🔄",
        content: `
<p>As your project matures, you may need to evolve your token mechanics to serve a larger, more diverse community.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">💱</span><div><strong>Migration event</strong> — create V2 token and give V1 holders a 1:1 swap. Frame it as an upgrade, not a restart</div></div>
  <div class="info-row"><span class="info-icon">⚙️</span><div><strong>New mechanics</strong> — introduce staking, reflection, or deflationary burns that weren't in V1</div></div>
  <div class="info-row"><span class="info-icon">📢</span><div><strong>Community vote</strong> — let holders vote on V2 details. Makes them invested in the success of the upgrade</div></div>
  <div class="info-row"><span class="info-icon">🔒</span><div><strong>Re-lock LP</strong> — fresh LP lock for V2 is a new trust signal. Don't skip this step</div></div>
</div>
<div class="step-action"><div class="action-num">⚠️</div><div>V2 migrations are high-risk. Only do this if V1 has a legitimate technical limitation or community demand. Never use V2 to dump on your V1 holders — it's career-ending in this space.</div></div>`,
      },
      {
        lesson: "Advanced",
        title: "Building a Legacy",
        gengarSpeech: "Most meme coins are forgotten in 6 months. The ones that become legends are built by people who cared about more than the price. 👻🏆",
        content: `
<p>True legacy in the meme coin space means your project becomes a reference point, not just a chart.</p>
<div class="info-card">
  <div class="info-row"><span class="info-icon">📚</span><div><strong>Document everything</strong> — create a wiki or history page. Your journey becomes inspirational content for the next generation</div></div>
  <div class="info-row"><span class="info-icon">🎓</span><div><strong>Educate your community</strong> — teach your holders about crypto. An educated community makes better decisions and stays longer</div></div>
  <div class="info-row"><span class="info-icon">🌱</span><div><strong>Give back</strong> — donate a portion of treasury to a cause your community cares about. Generosity creates positive press and genuine goodwill</div></div>
  <div class="info-row"><span class="info-icon">🤝</span><div><strong>Mentor others</strong> — help new founders in your community. The goodwill compounds back into your project's reputation</div></div>
</div>
<div class="step-action"><div class="action-num">🚀</div><div>You started this journey as a student. Finish it as a teacher. The meme coin ecosystem grows stronger when successful founders pay it forward. Now go build something legendary. 👻</div></div>`,
      },
    ],
  },
];
