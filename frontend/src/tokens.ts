const BACKEND = "/api";
declare const window: Window & { getT?: (key: string) => string };
const gT = (key: string) => window.getT ? window.getT(key) : key;

interface Token {
  name: string;
  symbol: string;
  volume_usd: number;
  trades: number;
  contract?: string;
  // hot
  graduated_at?: string;
  tx?: string;
  liquidity_bnb?: number | null;
  // graduated (four.meme direct)
  price_usd?: number;
  cap_usd?: number | null;
  change_1h?: number;
  img?: string;
  tag?: string;
}

type Panel = 0 | 1;
let currentPanel: Panel = 0;

const PANELS = [
  { icon: "🎓", labelKey: "app_panel0", endpoint: "/tokens/graduated" },
  { icon: "🔥", labelKey: "app_panel1", endpoint: "/tokens/trending"  },
];

function formatVolume(v: number): string {
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(1)}M`;
  if (v >= 1_000)     return `$${(v / 1_000).toFixed(1)}K`;
  return `$${v.toFixed(0)}`;
}

function formatPrice(p: number): string {
  if (!p) return "—";
  if (p < 0.000001) return `$${p.toExponential(2)}`;
  if (p < 0.01)     return `$${p.toFixed(6)}`;
  if (p < 1)        return `$${p.toFixed(4)}`;
  return `$${p.toFixed(2)}`;
}

function formatCap(c: number | null | undefined): string {
  if (!c) return "—";
  if (c >= 1_000_000) return `$${(c / 1_000_000).toFixed(1)}M`;
  if (c >= 1_000)     return `$${(c / 1_000).toFixed(1)}K`;
  return `$${c.toFixed(0)}`;
}

function hotCardHTML(token: Token, rank: number): string {
  const medal = ["🥇", "🥈", "🥉"][rank - 1] ?? `#${rank}`;
  const isTop3 = rank <= 3;
  return `
    <div class="token-card">
      <div class="token-rank">${medal} RANK ${rank}</div>
      <div class="token-row">
        <div>
          <div class="token-symbol">${token.symbol || "???"}</div>
          <div class="token-name">${token.name || "Unknown"}</div>
        </div>
        <div style="text-align:right">
          <div class="token-vol">${formatVolume(token.volume_usd)}</div>
          <div class="token-vol-label">24h VOL</div>
        </div>
      </div>
      <div class="token-stats">
        <div class="token-stat">
          <div class="token-stat-val">${token.trades.toLocaleString()}</div>
          <div class="token-stat-lbl">Trades</div>
        </div>
        <div class="token-stat">
          <div class="token-stat-val">${isTop3 ? gT('app_hot') : gT('app_active')}</div>
          <div class="token-stat-lbl">Status</div>
        </div>
      </div>
    </div>
  `;
}

function graduatedCardHTML(token: Token, rank: number): string {
  const change  = token.change_1h ?? 0;
  const changeColor = change >= 0 ? "#22c55e" : "#ef4444";
  const changeStr   = `${change >= 0 ? "+" : ""}${change.toFixed(1)}%`;
  const bscUrl  = `https://bscscan.com/token/${token.contract}`;
  const fourUrl = `https://four.meme/token/${token.contract}`;

  const imgEl = token.img
    ? `<img src="${token.img}" alt="${token.symbol}" class="grad-img" onerror="this.style.display='none'" />`
    : `<div class="grad-img grad-img-fallback">${(token.symbol || "?")[0]}</div>`;

  return `
    <div class="token-card grad-card">
      <div class="grad-card-header">
        ${imgEl}
        <div class="grad-card-info">
          <div class="grad-symbol">${token.symbol || "???"}</div>
          <div class="token-name">${token.name || "Unknown"}</div>
          ${token.tag ? `<span class="grad-tag">${token.tag}</span>` : ""}
        </div>
        <div class="grad-change" style="color:${changeColor}">${changeStr}</div>
      </div>
      <div class="grad-card-stats">
        <div class="grad-stat">
          <div class="grad-stat-val">${formatPrice(token.price_usd ?? 0)}</div>
          <div class="grad-stat-lbl">Price</div>
        </div>
        <div class="grad-stat">
          <div class="grad-stat-val">${formatCap(token.cap_usd)}</div>
          <div class="grad-stat-lbl">Mkt Cap</div>
        </div>
        <div class="grad-stat">
          <div class="grad-stat-val">${formatVolume(token.volume_usd)}</div>
          <div class="grad-stat-lbl">1h Vol</div>
        </div>
      </div>
      <div class="grad-links">
        <a href="${fourUrl}" target="_blank" class="grad-link grad-link-four">Four.meme ↗</a>
        <a href="${bscUrl}"  target="_blank" class="grad-link grad-link-bsc">BscScan ↗</a>
      </div>
    </div>
  `;
}

async function fetchAndRender(panel: Panel): Promise<void> {
  const list = document.getElementById("tokens-list")!;
  list.innerHTML = `<div class="token-loading">Loading...</div>`;

  const { endpoint } = PANELS[panel];

  try {
    const resp = await fetch(`${BACKEND}${endpoint}`);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data: Token[] = await resp.json();

    if (!data.length || (data[0] as any).error) {
      list.innerHTML = `<div class="token-loading">${(data[0] as any)?.error ?? "No data"}</div>`;
      return;
    }

    list.innerHTML = data.map((t, i) => graduatedCardHTML(t, i + 1)).join("");

  } catch (e: any) {
    list.innerHTML = `<div class="token-loading">Error: ${e.message}</div>`;
  }
}

function updatePanelHeader(panel: Panel): void {
  const { icon, labelKey } = PANELS[panel];
  document.getElementById("panel-icon")!.textContent  = icon;
  document.getElementById("panel-label")!.textContent = gT(labelKey);
  document.querySelectorAll(".panel-dot").forEach((d, i) =>
    d.classList.toggle("active", i === panel)
  );
}

function switchPanel(dir: 1 | -1): void {
  currentPanel = ((currentPanel + dir + PANELS.length) % PANELS.length) as Panel;
  updatePanelHeader(currentPanel);
  fetchAndRender(currentPanel);
}

export function initTokenPanel(): void {
  document.getElementById("panel-prev")!.addEventListener("click", () => switchPanel(-1));
  document.getElementById("panel-next")!.addEventListener("click", () => switchPanel(1));

  document.querySelectorAll(".panel-dot").forEach((d) =>
    d.addEventListener("click", () => {
      const idx = parseInt((d as HTMLElement).dataset.panel ?? "0") as Panel;
      currentPanel = idx;
      updatePanelHeader(currentPanel);
      fetchAndRender(currentPanel);
    })
  );

  fetchAndRender(0);
  setInterval(() => fetchAndRender(currentPanel), 30_000);

  document.addEventListener('lang:change', () => {
    updatePanelHeader(currentPanel);
    fetchAndRender(currentPanel);
  });
}
