import "./style.css";
declare const window: Window & { getT?: (key: string) => string };
import { STEPS as STEPS_PHASE1, STEPS_PHASE2, STEPS_PHASE3, STEPS_PHASE4, STEPS_PHASE5, STEPS_PHASE6, STEPS_PHASE7, STEPS_PHASE8 } from "./tutorial";
import { STEPS_PHASE1_ZH, STEPS_PHASE2_ZH, STEPS_PHASE3_ZH, STEPS_PHASE4_ZH, STEPS_PHASE5_ZH, STEPS_PHASE6_ZH, STEPS_PHASE7_ZH, STEPS_PHASE8_ZH } from "./tutorial_zh";
import { initLive2D, triggerSpeech, triggerPhaseCompleteCelebration, triggerGraduationCelebration, setPhaseExpression } from "./live2d";
import { initTokenPanel } from "./tokens";
import { walletConnected, walletAddress, connectWallet, attachWalletButton, tryAutoConnect } from "./wallet";
import { attachLaunchButton } from "./launch";

const isZh = () => localStorage.getItem('lp_lang') === 'zh';

const ALL_PHASES_EN = [
  { phase: 1, steps: STEPS_PHASE1 },
  { phase: 2, steps: STEPS_PHASE2 },
  { phase: 3, steps: STEPS_PHASE3 },
  { phase: 4, steps: STEPS_PHASE4 },
  { phase: 5, steps: STEPS_PHASE5 },
  { phase: 6, steps: STEPS_PHASE6 },
  { phase: 7, steps: STEPS_PHASE7 },
  { phase: 8, steps: STEPS_PHASE8 },
];

const ALL_PHASES_ZH = [
  { phase: 1, steps: STEPS_PHASE1_ZH },
  { phase: 2, steps: STEPS_PHASE2_ZH },
  { phase: 3, steps: STEPS_PHASE3_ZH },
  { phase: 4, steps: STEPS_PHASE4_ZH },
  { phase: 5, steps: STEPS_PHASE5_ZH },
  { phase: 6, steps: STEPS_PHASE6_ZH },
  { phase: 7, steps: STEPS_PHASE7_ZH },
  { phase: 8, steps: STEPS_PHASE8_ZH },
];

const getAllPhases = () => isZh() ? ALL_PHASES_ZH : ALL_PHASES_EN;

let STEPS = STEPS_PHASE1;
let currentPhase = 1;
let maxPhase = 1;
let reviewingPastPhase = false; // true when navigating back to a completed phase

let ALL_PHASES = getAllPhases();

const MAX_PHASE_KEY = "meme-coach-max-phase";

// ── Global step index helpers ───────────────────────────────────────────────
// Each phase's steps are numbered globally (Phase1: 0-7, Phase2: 8-15, etc.)
// This prevents cross-phase index collisions in storage and backend sync.
function globalIndex(phase: number, localStep: number): number {
  let offset = 0;
  for (const { phase: p, steps } of ALL_PHASES) {
    if (p === phase) return offset + localStep;
    offset += steps.length;
  }
  return localStep;
}

// ── State ──────────────────────────────────────────────────────────────────
let currentStep = 0;
let completedSteps = new Set<number>();

// ── Progress persistence ────────────────────────────────────────────────────
const PROGRESS_KEY   = "meme-coach-progress";
const PHASE_KEY      = "meme-coach-phase";
const LAST_STEP_KEY  = "meme-coach-last-step";

function loadLocalProgress(): void {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (raw) (JSON.parse(raw) as number[]).forEach(i => completedSteps.add(i));
  } catch { /* ignore */ }
}

function saveLocalProgress(): void {
  const data = JSON.stringify([...completedSteps]);
  localStorage.setItem(PROGRESS_KEY, data);
  // Mirror under wallet address so progress survives a localStorage clear
  if (walletConnected && walletAddress) {
    localStorage.setItem(`${PROGRESS_KEY}-w-${walletAddress}`, data);
  }
}

function restoreWalletProgress(): boolean {
  if (!walletConnected || !walletAddress) return false;
  try {
    const raw = localStorage.getItem(`${PROGRESS_KEY}-w-${walletAddress}`);
    if (!raw) return false;
    const before = completedSteps.size;
    (JSON.parse(raw) as number[]).forEach(i => completedSteps.add(i));
    if (completedSteps.size > before) saveLocalProgress();
    return completedSteps.size > before;
  } catch { return false; }
}

function savePhaseAndStep(): void {
  localStorage.setItem(PHASE_KEY, String(currentPhase));
  localStorage.setItem(LAST_STEP_KEY, String(currentStep));
}

export async function markStepComplete(n: number): Promise<void> {
  const gi = globalIndex(currentPhase, n);
  if (completedSteps.has(gi)) return;
  completedSteps.add(gi);
  saveLocalProgress();
  try {
    await fetch("/api/progress/step", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: getUserId(), step_index: gi, step_title: STEPS[n].title }),
    });
  } catch { /* localStorage is the fallback */ }
}

async function fetchRemoteProgress(): Promise<void> {
  try {
    const res = await fetch(`/api/progress/${getUserId()}`);
    const data = await res.json();
    const before = completedSteps.size;
    (data.completed as number[] || []).forEach(i => completedSteps.add(i));
    // Persist to localStorage if remote had new data (wallet is source of truth)
    if (completedSteps.size > before) saveLocalProgress();
  } catch { /* ignore */ }
}

function firstUncompletedStep(): number {
  for (let i = 0; i < STEPS.length; i++) {
    if (!completedSteps.has(globalIndex(currentPhase, i))) return i;
  }
  return STEPS.length - 1;
}

// Persist an anonymous ID across page reloads (used before wallet connects)
function getAnonId(): string {
  let id = localStorage.getItem("meme-coach-anon-id");
  if (!id) { id = crypto.randomUUID(); localStorage.setItem("meme-coach-anon-id", id); }
  return id;
}
// Always returns wallet address if connected, otherwise the stable anon ID
export function getUserId(): string {
  return (walletConnected && walletAddress)
    ? walletAddress.toLowerCase()
    : getAnonId();
}

// ── DOM refs ───────────────────────────────────────────────────────────────
const stepNum      = document.getElementById("step-num")!;
const stepTotal    = document.getElementById("step-total")!;
const stepTitle    = document.getElementById("step-title")!;
const stepContent  = document.getElementById("step-content")!;
const speechText   = document.getElementById("speech-text")!;
const btnPrev      = document.getElementById("btn-prev") as HTMLButtonElement;
const btnNext      = document.getElementById("btn-next") as HTMLButtonElement;
const dotsEl       = document.getElementById("step-dots")!;
const progressEl   = document.getElementById("progress-track")!;
const chatInput    = document.getElementById("chat-input") as HTMLInputElement;
const chatSend     = document.getElementById("chat-send")!;
const phoneTimeEl  = document.getElementById("phone-time")!;
const phone        = document.getElementById("phone")!;
const phoneWrap    = document.getElementById("phone-wrap")!;

// ── Clock ──────────────────────────────────────────────────────────────────
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, "0");
  const m = String(now.getMinutes()).padStart(2, "0");
  phoneTimeEl.textContent = `${h}:${m}`;
}
updateClock();
setInterval(updateClock, 10_000);

// ── Typewriter ─────────────────────────────────────────────────────────────
let _typewriterTimer: ReturnType<typeof setInterval> | null = null;

function typewrite(el: HTMLElement, text: string, speed = 22): Promise<void> {
  if (_typewriterTimer !== null) { clearInterval(_typewriterTimer); _typewriterTimer = null; }
  el.textContent = "";
  return new Promise((resolve) => {
    let i = 0;
    _typewriterTimer = setInterval(() => {
      el.textContent += text[i++];
      if (i >= text.length) {
        clearInterval(_typewriterTimer!);
        _typewriterTimer = null;
        resolve();
      }
    }, speed);
  });
}

// ── Tutorial rendering ─────────────────────────────────────────────────────
function buildDots() {
  dotsEl.innerHTML = STEPS.map((_, i) =>
    `<div class="dot${i === currentStep ? " active" : ""}" data-i="${i}"></div>`
  ).join("");
  dotsEl.querySelectorAll(".dot").forEach(d =>
    d.addEventListener("click", () => goToStep(parseInt((d as HTMLElement).dataset.i!)))
  );
}

function buildProgress() {
  progressEl.innerHTML = "";
  let activeEl: HTMLElement | null = null;

  for (const { phase, steps } of ALL_PHASES) {
    if (phase > maxPhase) break;

    const isCurrentPhase = phase === currentPhase;
    const isPastPhase = phase < currentPhase;
    const accKey = `phase-acc-${phase}`;
    // Default: current phase open, past phases closed — unless user overrode in localStorage
    const storedState = localStorage.getItem(accKey);
    const isOpen = storedState !== null ? storedState === "open" : isCurrentPhase;

    const section = document.createElement("div");
    section.className = `phase-section${isPastPhase ? " phase-past" : ""}${isCurrentPhase ? " phase-active" : ""}`;

    // ── Phase header ──────────────────────────────────────────────────────
    const hdr = document.createElement("div");
    hdr.className = "phase-hdr";
    hdr.style.cursor = "pointer";
    const isZh = localStorage.getItem('lp_lang') === 'zh';
    hdr.innerHTML = `
      <span class="phase-hdr-arrow">${isOpen ? "▾" : "▸"}</span>
      <span class="phase-hdr-title">${isZh ? `第 ${phase} 阶段` : `PHASE ${phase}`}</span>
      <span class="phase-hdr-badge">${isPastPhase ? (isZh ? "✓ 完成" : "✓ DONE") : (isZh ? "● 进行中" : "● ACTIVE")}</span>
    `;

    // ── Steps body ────────────────────────────────────────────────────────
    const body = document.createElement("div");
    body.className = `phase-body${isOpen ? "" : " closed"}`;

    steps.forEach((s, i) => {
      const isDone = completedSteps.has(globalIndex(phase, i));
      const isActive = isCurrentPhase && i === currentStep;
      const el = document.createElement("div");
      el.className = `progress-step${isDone ? " done" : isActive ? " active" : ""}`;
      el.innerHTML = `<div class="ps-dot"></div><span>${s.title}${isDone && !isActive ? " ✓" : ""}</span>`;
      el.addEventListener("click", (e) => { e.stopPropagation(); switchToPhase(phase, i); });
      body.appendChild(el);
      if (isActive) activeEl = el;
    });

    hdr.addEventListener("click", () => {
      const nowOpen = !body.classList.contains("closed");
      body.classList.toggle("closed", nowOpen);
      hdr.querySelector<HTMLElement>(".phase-hdr-arrow")!.textContent = nowOpen ? "▸" : "▾";
      localStorage.setItem(accKey, nowOpen ? "closed" : "open");
    });

    section.appendChild(hdr);
    section.appendChild(body);
    progressEl.appendChild(section);
  }

  // Scroll the active step into view
  if (activeEl) {
    requestAnimationFrame(() => (activeEl as HTMLElement).scrollIntoView({ block: "nearest", behavior: "smooth" }));
  }
}

// Navigate to a specific phase + step (handles past phase review)
function switchToPhase(phase: number, stepIndex: number) {
  if (phase === currentPhase) {
    goToStep(stepIndex);
    return;
  }
  reviewingPastPhase = phase < maxPhase;
  currentPhase = phase;
  STEPS = ALL_PHASES.find(p => p.phase === phase)!.steps;
  setPhaseExpression(phase);
  goToStep(stepIndex);
}

async function goToStep(n: number) {
  if (n < 0 || n >= STEPS.length) return;
  currentStep = n;
  const step = STEPS[n];

  stepNum.textContent = String(n + 1);
  stepTotal.textContent = String(STEPS.length);
  stepTitle.textContent = step.title;
  stepContent.innerHTML = step.content;

  btnPrev.textContent = window.getT ? window.getT('app_back') : '← Back';
  btnPrev.disabled = n === 0;
  btnNext.textContent = n === STEPS.length - 1 ? (window.getT ? window.getT('app_finish') : 'Finish 🎉') : (window.getT ? window.getT('app_next') : 'Next →');
  // Phase 2 step 0: block Next until Telegram confirmed (skip when reviewing)
  const needsTgConfirm = currentPhase === 2 && n === 0 && !reviewingPastPhase;
  btnNext.disabled = needsTgConfirm
    ? localStorage.getItem(TG_GROUP_KEY + "-confirmed") !== "yes"
    : false;

  buildDots();
  buildProgress();
  savePhaseAndStep();

  // Scroll content to top
  document.getElementById("step-content-area")!.scrollTop = 0;

  // Attach wallet button if on step 3 (index 2) — phase 1 only
  if (currentPhase === 1 && n === 2) attachWalletButton();
  // Attach launch button if on step 6 (index 5) — phase 1 only
  if (currentPhase === 1 && n === 5) attachLaunchButton();
  // Attach telegram check on phase 2 step 1 (index 0)
  if (currentPhase === 2 && n === 0) attachTelegramCheck();

  // Gengar speech with typewriter
  triggerSpeech();
  await typewrite(speechText, step.gengarSpeech, 20);
}

btnPrev.addEventListener("click", () => goToStep(currentStep - 1));
let telegramGroupConfirmed = false;
const TG_GROUP_KEY = "meme-coach-tg-group";

function attachTelegramCheck() {
  const area = document.getElementById("tg-check-area");
  if (!area) return;

  const saved = localStorage.getItem(TG_GROUP_KEY) || "";

  const alreadyConfirmed = localStorage.getItem(TG_GROUP_KEY + "-confirmed") === "yes";

  area.innerHTML = `
    <div class="tg-check-box">
      <div class="tg-check-label">🔗 Your Telegram group name or link</div>
      <div class="tg-input-row">
        <input
          id="tg-group-input"
          class="tg-input"
          type="text"
          placeholder="e.g. @mygroup, t.me/mygroup, My Group..."
          value="${saved}"
          autocomplete="off"
          spellcheck="false"
        />
      </div>
      <label class="tg-confirm-label">
        <input type="checkbox" id="tg-confirm-check" ${alreadyConfirmed ? "checked" : ""} />
        My group is live and ready ✓
      </label>
    </div>
  `;

  const input        = document.getElementById("tg-group-input") as HTMLInputElement;
  const confirmCheck = document.getElementById("tg-confirm-check") as HTMLInputElement;

  telegramGroupConfirmed = alreadyConfirmed;
  btnNext.disabled = !telegramGroupConfirmed;

  input.addEventListener("input", () => {
    localStorage.setItem(TG_GROUP_KEY, input.value.trim());
  });

  confirmCheck.addEventListener("change", () => {
    telegramGroupConfirmed = confirmCheck.checked;
    if (telegramGroupConfirmed) {
      localStorage.setItem(TG_GROUP_KEY, input.value.trim());
      localStorage.setItem(TG_GROUP_KEY + "-confirmed", "yes");
    } else {
      localStorage.removeItem(TG_GROUP_KEY + "-confirmed");
    }
    btnNext.disabled = !telegramGroupConfirmed;
  });
}

btnNext.addEventListener("click", async () => {
  // Step 3 (index 2) → step 4 requires wallet connection
  if (currentStep === 2 && !walletConnected && currentPhase === 1) {
    const ok = await connectWallet();
    if (!ok) return; // blocked until connected
    // Wallet just connected — restore progress from wallet key and backend
    restoreWalletProgress();
    await fetchRemoteProgress();
    buildProgress();
  }

  // Mark current step as complete in Unibase memory
  await markStepComplete(currentStep);
  buildProgress();

  if (currentStep === STEPS.length - 1) {
    if (reviewingPastPhase || currentPhase < maxPhase) {
      // Reviewing — advance sequentially to the next phase (no overlay)
      switchToPhase(currentPhase + 1, 0);
    } else if (currentPhase < ALL_PHASES.length) {
      const nextPhase = currentPhase + 1;
      maxPhase = Math.max(maxPhase, nextPhase);
      localStorage.setItem(MAX_PHASE_KEY, String(maxPhase));
      showPhaseCompleteOverlay(currentPhase, nextPhase);
    } else {
      // 🎓 GRADUATION — Phase 8 complete!
      launchGraduationConfetti();
      triggerGraduationCelebration();
      btnNext.textContent = window.getT ? window.getT('app_graduated') : '🎓 Graduated!';
      btnNext.disabled = true;
    }
  } else {
    goToStep(currentStep + 1);
  }
});

// ── Phase complete overlay ──────────────────────────────────────────────────
type PhaseCopy = { title: string; sub: string; badge: string; desc: string; btn: string };
const PHASE_COPY: Record<number, PhaseCopy> = {
  1: {
    title: "PHASE 1<br/>COMPLETED!",
    sub: "Your token is live. Now the real game begins...",
    badge: "PHASE 2 UNLOCKED",
    desc: "<strong>8 elite routines</strong> to take your token to the moon:<br/>community, visibility, KOLs, trending &amp; the road to PancakeSwap.",
    btn: "Continue to Phase 2 →",
  },
  2: {
    title: "PHASE 2<br/>COMPLETED!",
    sub: "You've mastered the growth playbook. Time to level up as a dev...",
    badge: "PHASE 3 UNLOCKED",
    desc: "<strong>8 pro strategies</strong> to become a successful token dev:<br/>on-chain data, burn events, CEX listings, utility & long-term hype.",
    btn: "Continue to Phase 3 →",
  },
  3: {
    title: "PHASE 3<br/>COMPLETED!",
    sub: "You're a real dev now. Time to make your token last...",
    badge: "PHASE 4 UNLOCKED",
    desc: "<strong>8 strategies</strong> to keep your token alive months after launch:<br/>holder retention, re-igniting hype, bear market survival & long-term growth.",
    btn: "Continue to Phase 4 →",
  },
  4: {
    title: "PHASE 4<br/>COMPLETED!",
    sub: "You've mastered long-term survival. Time to grow your network...",
    badge: "PHASE 5 UNLOCKED",
    desc: "<strong>8 strategies</strong> to build powerful partnerships:<br/>collabs, KOL deals, CEX relationships & avoiding scam partners.",
    btn: "Continue to Phase 5 →",
  },
  5: {
    title: "PHASE 5<br/>COMPLETED!",
    sub: "Your network is built. Time to grow your ecosystem...",
    badge: "PHASE 6 UNLOCKED",
    desc: "<strong>8 strategies</strong> to turn your community into an ecosystem:<br/>ambassadors, governance, UGC, regional groups, token-gating & a mini-DAO.",
    btn: "Continue to Phase 6 →",
  },
  6: {
    title: "PHASE 6<br/>COMPLETED!",
    sub: "Your ecosystem is alive. Now master the money side...",
    badge: "PHASE 7 UNLOCKED",
    desc: "<strong>8 advanced strategies</strong> for tokenomics & revenue:<br/>buybacks, burns, LP management, treasury, tax strategy & dev wallet transparency.",
    btn: "Continue to Phase 7 →",
  },
  7: {
    title: "PHASE 7<br/>COMPLETED!",
    sub: "You've mastered everything. One final chapter awaits...",
    badge: "PHASE 8 UNLOCKED",
    desc: "A special message from the Genguru team — you've earned it.",
    btn: "Continue to Phase 8 →",
  },
};

const PHASE_COPY_ZH: Record<number, PhaseCopy> = {
  1: { title: "第 1 阶段<br/>完成！", sub: "你的代币已上线。真正的游戏现在开始...", badge: "第 2 阶段已解锁", desc: "<strong>8个精英套路</strong>将你的代币送上月球：<br/>社区、曝光度、KOL、趋势 & PancakeSwap之路。", btn: "继续第 2 阶段 →" },
  2: { title: "第 2 阶段<br/>完成！", sub: "你已掌握增长手册。是时候升级成为开发者...", badge: "第 3 阶段已解锁", desc: "<strong>8个专业策略</strong>成为成功的代币开发者：<br/>链上数据、销毁事件、CEX上市、实用性 & 长期炒作。", btn: "继续第 3 阶段 →" },
  3: { title: "第 3 阶段<br/>完成！", sub: "你现在是真正的开发者了。让你的代币持续存在...", badge: "第 4 阶段已解锁", desc: "<strong>8个策略</strong>在发射数月后保持代币活跃：<br/>持有者留存、重新点燃炒作、熊市生存 & 长期增长。", btn: "继续第 4 阶段 →" },
  4: { title: "第 4 阶段<br/>完成！", sub: "你已掌握长期生存。是时候扩大你的网络...", badge: "第 5 阶段已解锁", desc: "<strong>8个策略</strong>建立强大的合作伙伴关系：<br/>合作、KOL交易、CEX关系 & 避免诈骗合作伙伴。", btn: "继续第 5 阶段 →" },
  5: { title: "第 5 阶段<br/>完成！", sub: "你的网络已建立。是时候发展你的生态系统...", badge: "第 6 阶段已解锁", desc: "<strong>8个策略</strong>将你的社区变成生态系统：<br/>大使、治理、UGC、地区群组、代币门控 & 迷你DAO。", btn: "继续第 6 阶段 →" },
  6: { title: "第 6 阶段<br/>完成！", sub: "你的生态系统已上线。现在掌握资金面...", badge: "第 7 阶段已解锁", desc: "<strong>8个高级策略</strong>用于代币经济学 & 收入：<br/>回购、销毁、LP管理、国库、税务策略 & 开发钱包透明度。", btn: "继续第 7 阶段 →" },
  7: { title: "第 7 阶段<br/>完成！", sub: "你已掌握一切。最后一章等待着你...", badge: "第 8 阶段已解锁", desc: "来自 Genguru 团队的特别信息——你赢得了它。", btn: "继续第 8 阶段 →" },
};

function showPhaseCompleteOverlay(completedPhase: number, nextPhase: number) {
  const isZh = localStorage.getItem('lp_lang') === 'zh';
  const copyMap = isZh ? PHASE_COPY_ZH : PHASE_COPY;
  const copy = copyMap[completedPhase] ?? {
    title: isZh ? `第 ${completedPhase} 阶段<br/>完成！` : `PHASE ${completedPhase}<br/>COMPLETED!`,
    sub: isZh ? "继续前进..." : "On to the next chapter...",
    badge: isZh ? `第 ${nextPhase} 阶段已解锁` : `PHASE ${nextPhase} UNLOCKED`,
    desc: isZh ? "继续前进——你在正确的道路上。" : "Keep going — you're on the right path.",
    btn: isZh ? `继续第 ${nextPhase} 阶段 →` : `Continue to Phase ${nextPhase} →`,
  };

  // Animate Gengar canvas to center
  const canvas = document.getElementById("live2d-canvas")!;
  canvas.classList.add("gengar-big");
  triggerPhaseCompleteCelebration();

  const overlay = document.createElement("div");
  overlay.id = "phase-complete-overlay";
  overlay.innerHTML = `
    <div class="phase-complete-content">
      <div class="phase-complete-title">${copy.title}</div>
      <div class="phase-complete-sub">${copy.sub}</div>
      <div class="phase-complete-next">
        <div class="phase-next-badge">${copy.badge}</div>
        <p class="phase-next-desc">${copy.desc}</p>
      </div>
      <button class="phase-continue-btn" id="btn-phase-continue">${copy.btn}</button>
    </div>
  `;
  // Remove any stale overlay left from a previous phase
  document.getElementById("phase-complete-overlay")?.remove();

  document.getElementById("app")!.appendChild(overlay);

  overlay.querySelector<HTMLButtonElement>("#btn-phase-continue")!.addEventListener("click", () => {
    canvas.classList.remove("gengar-big");
    overlay.classList.add("phase-overlay-out");
    setTimeout(() => {
      overlay.remove();
      reviewingPastPhase = false;
      currentPhase = nextPhase;
      maxPhase = Math.max(maxPhase, nextPhase);
      STEPS = ALL_PHASES.find(p => p.phase === nextPhase)!.steps;
      localStorage.setItem(PHASE_KEY, String(nextPhase));
      localStorage.setItem(MAX_PHASE_KEY, String(maxPhase));
      setPhaseExpression(nextPhase);
      goToStep(0);
    }, 500);
  });
}

// ── Chat ───────────────────────────────────────────────────────────────────
function removeExistingOverlay() {
  phoneWrap.querySelector(".chat-response-overlay")?.remove();
}

function showResponseOverlay(html: string) {
  removeExistingOverlay();
  const div = document.createElement("div");
  div.className = "chat-response-overlay";
  div.innerHTML = `
    <button class="close-btn" title="Close">✕</button>
    ${html}
  `;
  div.querySelector(".close-btn")!.addEventListener("click", () => div.remove());
  phoneWrap.appendChild(div);
}

function showTypingOverlay() {
  removeExistingOverlay();
  const div = document.createElement("div");
  div.className = "chat-response-overlay";
  div.innerHTML = `<div class="typing"><span></span><span></span><span></span></div>`;
  phoneWrap.appendChild(div);
  return div;
}

async function sendMessage() {
  const msg = chatInput.value.trim();
  if (!msg) return;
  chatInput.value = "";
  chatInput.disabled = true;

  const overlay = showTypingOverlay();

  try {
    const resp = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: getUserId(), message: msg }),
    });
    const data = await resp.json();
    overlay.remove();
    showResponseOverlay(`<div>${data.reply.replace(/\n/g, "<br/>")}</div>`);
    triggerSpeech();
    typewrite(speechText, data.reply.slice(0, 120) + (data.reply.length > 120 ? "..." : ""), 18);
  } catch {
    overlay.remove();
    showResponseOverlay("⚠️ Couldn't reach the backend. Is it running?");
  } finally {
    chatInput.disabled = false;
    chatInput.focus();
  }
}

chatSend.addEventListener("click", sendMessage);
chatInput.addEventListener("keydown", (e) => { if (e.key === "Enter") sendMessage(); });

// ── Particle background ────────────────────────────────────────────────────
function initParticles() {
  const canvas = document.getElementById("bg-canvas") as HTMLCanvasElement;
  const ctx = canvas.getContext("2d")!;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const particles: { x: number; y: number; r: number; dx: number; dy: number; alpha: number }[] = [];
  for (let i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.5 + 0.3,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.1,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Subtle gradient bg
    const grad = ctx.createRadialGradient(
      canvas.width * 0.5, canvas.height * 0.5, 0,
      canvas.width * 0.5, canvas.height * 0.5, canvas.width * 0.7
    );
    grad.addColorStop(0, "rgba(28, 15, 58, 0.4)");
    grad.addColorStop(1, "rgba(7, 4, 15, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (const p of particles) {
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(168, 85, 247, ${p.alpha})`;
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }
  draw();
}

// ── Memory modal ────────────────────────────────────────────────────────────
function initMemoryModal() {
  const btn    = document.getElementById("btn-memory")!;
  const modal  = document.getElementById("memory-modal")!;
  const close  = document.getElementById("memory-modal-close")!;

  async function loadMemory() {
    const statusBar = document.getElementById("memory-status-bar")!;
    const msgEl     = document.getElementById("memory-messages")!;
    msgEl.innerHTML = `<div class="memory-loading">${window.getT ? window.getT('app_mem_loading') : 'Fetching from Unibase...'}</div>`;

    try {
      const res  = await fetch(`/api/memory/${getUserId()}`);
      const data = await res.json();

      // Status bar
      const isOnChain = data.membase_active;
      statusBar.className = `memory-status-bar ${isOnChain ? "on-chain" : "local"}`;
      statusBar.innerHTML = `
        <div class="memory-dot"></div>
        ${isOnChain
          ? `🟢 Unibase on-chain memory active · ${data.count} messages stored`
          : `🟡 Local session memory · ${data.count} messages (Unibase connecting...)`}
      `;

      // Messages
      if (!data.messages || data.messages.length === 0) {
        msgEl.innerHTML = `<div class="memory-empty">👻 No messages yet in this session.<br/>Start chatting with Gengar!</div>`;
        return;
      }

      msgEl.innerHTML = data.messages.map((m: any) => {
        const isSystem = m.role === "system";
        const isUser   = m.role === "user";
        const avatar   = isSystem ? "🚀" : isUser ? "🧑" : "👻";
        const time     = m.timestamp ? `<div class="mem-time">${m.timestamp}</div>` : "";

        if (isSystem && m.content.startsWith("🚀 TOKEN LAUNCHED")) {
          const parts = m.content.split(" | ");
          const title = parts[0];
          const links = parts.slice(1).map((p: string) => {
            if (p.startsWith("Four.meme:")) {
              const url = p.replace("Four.meme: ", "");
              return `<a href="${url}" target="_blank" style="color:var(--green);text-decoration:underline">View on Four.meme ↗</a>`;
            }
            if (p.startsWith("TX:")) {
              const hash = p.replace("TX: ", "");
              return `<a href="https://bscscan.com/tx/${hash}" target="_blank" style="color:var(--gold);text-decoration:underline;font-size:9px">TX ↗</a>`;
            }
            return "";
          }).filter(Boolean).join(" · ");
          return `
            <div class="mem-msg" style="background:rgba(34,197,94,0.08);border:1px solid rgba(34,197,94,0.2)">
              <div class="mem-avatar">🚀</div>
              <div class="mem-body">
                <div class="mem-role" style="color:var(--green)">TOKEN LAUNCHED</div>
                <div class="mem-content" style="font-weight:700">${title.replace("🚀 TOKEN LAUNCHED: ", "")}</div>
                ${links ? `<div style="margin-top:4px;font-size:11px">${links}</div>` : ""}
                ${time}
              </div>
            </div>
          `;
        }

        return `
          <div class="mem-msg ${m.role}">
            <div class="mem-avatar">${avatar}</div>
            <div class="mem-body">
              <div class="mem-role">${isUser ? "YOU" : "GENGAR"}</div>
              <div class="mem-content">${m.content}</div>
              ${time}
            </div>
          </div>
        `;
      }).join("");
    } catch (e) {
      const msgEl = document.getElementById("memory-messages")!;
      msgEl.innerHTML = `<div class="memory-empty">❌ Could not load memory. Is the backend running?</div>`;
    }
  }

  btn.addEventListener("click", () => {
    modal.style.display = "flex";
    loadMemory();
  });
  close.addEventListener("click", () => { modal.style.display = "none"; });
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") modal.style.display = "none"; });
}

// ── Docs button ────────────────────────────────────────────────────────────
function initDocsButton() {
  const btn = document.getElementById("btn-docs");
  if (btn) btn.addEventListener("click", () => window.open("/docs.html", "_blank"));
}

function initAboutModal() { initDocsButton(); }

// ── Graduation confetti ────────────────────────────────────────────────────
function launchGraduationConfetti(): void {
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999";
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d")!;

  const COLORS = [
    "#a855f7","#c084fc","#e879f9",  // purples
    "#fbbf24","#f59e0b","#fde68a",  // golds
    "#22c55e","#86efac",            // greens
    "#f472b6","#fb7185",            // pinks
    "#60a5fa","#ffffff",            // blue & white
  ];

  type Shape = "rect" | "circle" | "star";
  interface Particle {
    x: number; y: number;
    vx: number; vy: number;
    color: string; shape: Shape;
    size: number; rot: number; rotV: number;
    alpha: number; decay: number;
  }

  const particles: Particle[] = [];

  // 4 cannons: bottom-left, bottom-right, bottom-center-L, bottom-center-R
  const cannons = [
    { x: 0.05, angle: -75 }, { x: 0.95, angle: -105 },
    { x: 0.3,  angle: -85 }, { x: 0.7,  angle: -95  },
  ];

  for (const c of cannons) {
    for (let i = 0; i < 55; i++) {
      const spread = (Math.random() - 0.5) * 40;
      const angleRad = ((c.angle + spread) * Math.PI) / 180;
      const speed = 8 + Math.random() * 16;
      particles.push({
        x: canvas.width  * c.x,
        y: canvas.height + 10,
        vx: Math.cos(angleRad) * speed,
        vy: Math.sin(angleRad) * speed,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        shape: (["rect","rect","circle","star"] as Shape[])[Math.floor(Math.random() * 4)],
        size:  7 + Math.random() * 11,
        rot:   Math.random() * Math.PI * 2,
        rotV:  (Math.random() - 0.5) * 0.25,
        alpha: 1,
        decay: 0.0025 + Math.random() * 0.004,
      });
    }
  }

  function star(ctx: CanvasRenderingContext2D, r: number) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const ri = i % 2 === 0 ? r : r * 0.45;
      i === 0 ? ctx.moveTo(ri * Math.cos(a), ri * Math.sin(a))
              : ctx.lineTo(ri * Math.cos(a), ri * Math.sin(a));
    }
    ctx.closePath();
    ctx.fill();
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = 0;
    for (const p of particles) {
      if (p.alpha <= 0) continue;
      alive++;
      p.vy  += 0.35;   // gravity
      p.vx  *= 0.992;  // air resistance
      p.x   += p.vx;
      p.y   += p.vy;
      p.rot += p.rotV;
      p.alpha -= p.decay;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.shadowBlur  = 6;
      ctx.shadowColor = p.color;

      if      (p.shape === "rect")   { ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2); }
      else if (p.shape === "circle") { ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2); ctx.fill(); }
      else                           { star(ctx, p.size / 2); }

      ctx.restore();
    }
    if (alive > 0) requestAnimationFrame(draw);
    else canvas.remove();
  }

  draw();
}

// ── Migrate old per-phase localStorage to global indices ───────────────────
function migrateProgress(): void {
  if (localStorage.getItem("meme-coach-migrated-v2")) return;
  const migrated = new Set<number>();
  for (const { phase, steps } of ALL_PHASES) {
    const raw = localStorage.getItem(`${PROGRESS_KEY}-p${phase}`);
    if (!raw) continue;
    try {
      let offset = 0;
      for (const { phase: p, steps: s } of ALL_PHASES) {
        if (p === phase) break;
        offset += s.length;
      }
      (JSON.parse(raw) as number[]).forEach(i => {
        if (i >= 0 && i < steps.length) migrated.add(offset + i);
      });
      localStorage.removeItem(`${PROGRESS_KEY}-p${phase}`);
    } catch { /* ignore */ }
  }
  if (migrated.size > 0) {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify([...migrated]));
  }
  localStorage.setItem("meme-coach-migrated-v2", "1");
}


// ── Boot loader ────────────────────────────────────────────────────────────
const bootLoaderEl  = document.getElementById("boot-loader")!;
const bootLogEl     = document.getElementById("boot-loader-log")!;
const bootBarEl     = document.getElementById("boot-loader-bar")!;

function showBootLoader() {
  bootLoaderEl.style.display = "flex";
}
function hideBootLoader() {
  bootLoaderEl.style.opacity = "1";
  bootLoaderEl.style.transition = "opacity 0.5s ease";
  bootLoaderEl.style.opacity = "0";
  setTimeout(() => { bootLoaderEl.style.display = "none"; bootLoaderEl.style.opacity = "1"; }, 500);
}
function bootLog(msg: string) {
  const line = document.createElement("div");
  line.className = "boot-line";
  line.textContent = "> " + msg;
  bootLogEl.appendChild(line);
  bootLogEl.scrollTop = bootLogEl.scrollHeight;
}
function bootProgress(pct: number) {
  bootBarEl.style.width = pct + "%";
}

// ── Boot ───────────────────────────────────────────────────────────────────
async function boot() {
  initParticles();
  migrateProgress();

  // Restore phase from last session
  ALL_PHASES = getAllPhases();
  maxPhase = parseInt(localStorage.getItem(MAX_PHASE_KEY) || "1", 10);
  const savedPhase = parseInt(localStorage.getItem(PHASE_KEY) || "1", 10);
  currentPhase = Math.min(savedPhase, maxPhase);
  STEPS = ALL_PHASES.find(p => p.phase === currentPhase)!.steps;

  stepTotal.textContent = String(STEPS.length);

  // Load progress (global indices, single key)
  loadLocalProgress();

  // Show loader only if wallet was previously saved (returning user)
  const hasWallet = !!localStorage.getItem("meme-coach-wallet");
  if (hasWallet) {
    showBootLoader();
    bootProgress(10);
    bootLog("Initializing Genguru...");
  }

  // Silent wallet auto-connect (no popup)
  const autoConnected = await tryAutoConnect();
  restoreWalletProgress(); // restore from wallet-keyed localStorage if available

  if (hasWallet) {
    bootProgress(30);
    bootLog(autoConnected ? "Wallet reconnected successfully." : "Wallet session restored.");
  }

  // Sync progress from backend (wallet address used if connected)
  if (hasWallet) {
    bootLog("Syncing progress from Unibase...");
    bootProgress(55);
  }
  await fetchRemoteProgress();

  if (hasWallet) {
    bootProgress(75);
    bootLog("Loading agent data & token panel...");
  }

  // Init Live2D
  const live2dCanvas = document.getElementById("live2d-canvas") as HTMLCanvasElement;
  initLive2D(live2dCanvas).then(() => setPhaseExpression(currentPhase)); // apply phase expression after model loads

  // Init token panel (hot + graduated)
  initTokenPanel();
  initMemoryModal();
  initAboutModal();

  if (hasWallet) {
    bootProgress(90);
    bootLog("Restoring your session...");
  }

  // Restore last visited step (or first uncompleted)
  const savedStep = parseInt(localStorage.getItem(LAST_STEP_KEY) || "-1", 10);
  const startStep = (savedStep >= 0 && savedStep < STEPS.length) ? savedStep : firstUncompletedStep();
  await goToStep(startStep);

  if (hasWallet) {
    bootProgress(100);
    bootLog("Ready.");
    setTimeout(() => hideBootLoader(), 600);
  }

  // Apply saved language to app elements after boot
  const savedLang = localStorage.getItem('lp_lang');
  if (savedLang && (window as any).lpSetLang) (window as any).lpSetLang(savedLang);
}

// Re-render current step and sidebar when language changes
document.addEventListener('lang:change', () => {
  ALL_PHASES = getAllPhases();
  STEPS = ALL_PHASES.find(p => p.phase === currentPhase)!.steps;
  goToStep(currentStep);
  buildProgress();
});

// Wait for landing to dismiss before booting the app
if (document.getElementById("landing")) {
  document.addEventListener("landing:exit", () => boot(), { once: true });
} else {
  boot();
}
