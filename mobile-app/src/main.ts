import "./style.css";
import { LESSONS } from "./tutorial";
import {
  initLive2D, triggerSpeech, setPhaseExpression,
  triggerGraduationCelebration, triggerPhaseCompleteCelebration,
  triggerIntroCinematic, resizeLive2D,
} from "./live2d";

// ── API KEY SETUP ─────────────────────────────────────────────────────────────
// Option A (recommended for web builds): set VITE_GROQ_API_KEY in a .env file
//   at the root of this project. Vite will inject it at build time.
//   Example:  VITE_GROQ_API_KEY=gsk_...
//
// Option B (recommended for production / mobile): route chat requests through
//   your own backend proxy so the key is never shipped in client code.
//   Replace the fetch URL below with your proxy endpoint and remove this line.
//
// WARNING: Never commit a real API key here. This file is public.
// ─────────────────────────────────────────────────────────────────────────────
const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY as string ?? "";
const GROQ_MODEL   = "llama-3.1-8b-instant";

// Flatten all steps
const STEPS = LESSONS.flatMap(l => l.steps);
const TOTAL = STEPS.length;

// State
let currentStep = 0;
const PROGRESS_KEY = "genguru-progress";
const completedSteps = new Set<number>();

function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (raw) (JSON.parse(raw) as number[]).forEach(i => completedSteps.add(i));
  } catch {}
}
function saveProgress() {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify([...completedSteps]));
}
function firstUncompleted() {
  for (let i = 0; i < TOTAL; i++) if (!completedSteps.has(i)) return i;
  return TOTAL - 1;
}

// DOM refs
const stepNum      = document.getElementById("step-num")!;
const stepTotal    = document.getElementById("step-total")!;
const stepTitle    = document.getElementById("step-title")!;
const stepContent  = document.getElementById("step-content")!;
const stepLessonTag = document.getElementById("step-lesson-tag")!;
const speechText   = document.getElementById("speech-text")!;
const btnPrev      = document.getElementById("btn-prev") as HTMLButtonElement;
const btnNext      = document.getElementById("btn-next") as HTMLButtonElement;
const dotsEl       = document.getElementById("step-dots")!;
const chatInput    = document.getElementById("chat-input") as HTMLInputElement;
const chatSend     = document.getElementById("chat-send")!;

// Typewriter
let _tw: ReturnType<typeof setInterval> | null = null;
function typewrite(el: HTMLElement, text: string, speed = 20): Promise<void> {
  if (_tw) { clearInterval(_tw); _tw = null; }
  el.textContent = "";
  return new Promise(resolve => {
    let i = 0;
    _tw = setInterval(() => {
      el.textContent += text[i++];
      if (i >= text.length) { clearInterval(_tw!); _tw = null; resolve(); }
    }, speed);
  });
}

// Lesson index for a step
function lessonOfStep(stepIndex: number): number {
  let count = 0;
  for (let l = 0; l < LESSONS.length; l++) {
    count += LESSONS[l].steps.length;
    if (stepIndex < count) return l;
  }
  return LESSONS.length - 1;
}

// Is this the last step of its lesson (but not last overall)?
function isLastStepOfLesson(stepIndex: number): boolean {
  if (stepIndex >= TOTAL - 1) return false;
  const li = lessonOfStep(stepIndex);
  let endIdx = 0;
  for (let i = 0; i <= li; i++) endIdx += LESSONS[i].steps.length;
  return stepIndex === endIdx - 1;
}

// Dots — show only current lesson's steps
function buildDots() {
  const li = lessonOfStep(currentStep);
  const lesson = LESSONS[li];
  let offset = 0;
  for (let i = 0; i < li; i++) offset += LESSONS[i].steps.length;
  dotsEl.innerHTML = lesson.steps.map((_, i) => {
    const gi = offset + i;
    const done = completedSteps.has(gi);
    const active = gi === currentStep;
    return `<div class="dot${active ? " active" : done ? " done" : ""}" data-i="${gi}"></div>`;
  }).join("");
  dotsEl.querySelectorAll(".dot").forEach(d =>
    d.addEventListener("click", () => goToStep(parseInt((d as HTMLElement).dataset.i!)))
  );
}

// Navigation
async function goToStep(n: number) {
  if (n < 0 || n >= TOTAL) return;
  currentStep = n;
  const step = STEPS[n];
  const li = lessonOfStep(n);
  const lesson = LESSONS[li];

  stepNum.textContent   = String(n + 1);
  stepTotal.textContent = String(TOTAL);
  stepTitle.textContent = step.title;
  stepContent.innerHTML = step.content;
  stepLessonTag.textContent = `${lesson.icon} ${lesson.name.toUpperCase()}`;

  btnPrev.disabled = n === 0;
  btnNext.textContent = n === TOTAL - 1 ? "Finish 🎉" : "Next →";
  btnNext.disabled = false;

  setPhaseExpression(Math.ceil((li + 1) / 2));
  buildDots();
  updateProgressPanel();
  document.getElementById("step-scroll")!.scrollTop = 0;

  triggerSpeech();
  await typewrite(speechText, step.gengarSpeech, 20);
}

// Lesson complete overlay
async function showLessonComplete(lessonIdx: number, nextLessonIdx: number): Promise<void> {
  const lesson     = LESSONS[lessonIdx];
  const nextLesson = LESSONS[nextLessonIdx];

  // Move live2d canvas into overlay and make it bigger
  const live2dCanvas = document.getElementById("live2d-canvas") as HTMLCanvasElement;
  const lcoWrap      = document.getElementById("lco-canvas-wrap")!;
  lcoWrap.appendChild(live2dCanvas);
  resizeLive2D(240, 280);

  document.getElementById("lco-done-name")!.textContent = `${lesson.icon} ${lesson.name}`;
  document.getElementById("lco-next-name")!.textContent = `${nextLesson.icon} ${nextLesson.name}`;

  const overlay = document.getElementById("lesson-complete-overlay")!;
  overlay.classList.remove("hidden");

  launchConfetti();
  triggerPhaseCompleteCelebration();

  return new Promise<void>(resolve => {
    const btn = document.getElementById("lco-continue")!;
    const handler = () => {
      btn.removeEventListener("click", handler);
      // Move canvas back to gengar-area
      const gengarArea = document.getElementById("gengar-area")!;
      gengarArea.appendChild(live2dCanvas);
      resizeLive2D(130, 155);
      overlay.classList.add("hidden");
      resolve();
    };
    btn.addEventListener("click", handler);
  });
}

// Button handlers
btnPrev.addEventListener("click", () => goToStep(currentStep - 1));

btnNext.addEventListener("click", async () => {
  completedSteps.add(currentStep);
  saveProgress();

  if (currentStep === TOTAL - 1) {
    updateProgressPanel();
    await showGraduation();
    return;
  }

  const nextStep     = currentStep + 1;
  const lessonEnding = isLastStepOfLesson(currentStep);

  updateProgressPanel();

  if (lessonEnding) {
    await showLessonComplete(lessonOfStep(currentStep), lessonOfStep(currentStep) + 1);
  }

  goToStep(nextStep);
});

// Graduation overlay
async function showGraduation(): Promise<void> {
  const live2dCanvas  = document.getElementById("live2d-canvas") as HTMLCanvasElement;
  const gradWrap      = document.getElementById("grad-canvas-wrap")!;
  gradWrap.appendChild(live2dCanvas);
  resizeLive2D(240, 280);

  const overlay = document.getElementById("graduation-overlay")!;
  overlay.classList.remove("hidden");

  // Epic confetti + Gengar 8-second celebration
  launchConfetti();
  setTimeout(() => launchConfetti(), 1200);
  triggerGraduationCelebration();

  // Hide the bottom bar nav so user can't go back
  (document.getElementById("btn-next") as HTMLButtonElement).disabled = true;
  (document.getElementById("btn-next") as HTMLButtonElement).textContent = "🎓";
}

// ── Level system ──
const LEVEL_TITLES = [
  "Normie", "Degen", "Token Curious", "Tokenomics Nerd",
  "Launch Vet", "Community Builder", "Visibility King",
  "Diamond Hand", "Meme Coin Guru",
];

function getCompletedLessons(): number {
  let count = 0;
  let offset = 0;
  for (const lesson of LESSONS) {
    const done = lesson.steps.filter((_, i) => completedSteps.has(offset + i)).length;
    if (done === lesson.steps.length) count++;
    offset += lesson.steps.length;
  }
  return count;
}

function getLevelXP(): { current: number; total: number } {
  const level = getCompletedLessons();
  if (level >= LESSONS.length) {
    return { current: LESSONS[LESSONS.length - 1].steps.length, total: LESSONS[LESSONS.length - 1].steps.length };
  }
  const lesson = LESSONS[level];
  let offset = 0;
  for (let i = 0; i < level; i++) offset += LESSONS[i].steps.length;
  const done = lesson.steps.filter((_, i) => completedSteps.has(offset + i)).length;
  return { current: done, total: lesson.steps.length };
}

// ── Progress / Profile panel ──
const panel = document.getElementById("progress-panel")!;

function updateProgressPanel() {
  const level    = getCompletedLessons();
  const title    = LEVEL_TITLES[level] ?? "Meme Coin Guru";
  const xp       = getLevelXP();
  const xpPct    = Math.round((xp.current / xp.total) * 100);
  const allDone  = level >= LESSONS.length;

  document.getElementById("pp-level-num")!.textContent   = String(level);
  document.getElementById("pp-level-title")!.textContent = title;
  document.getElementById("pp-xp-bar-fill")!.style.width = (allDone ? 100 : xpPct) + "%";
  document.getElementById("pp-xp-count")!.textContent    = allDone ? "MAX" : `${xp.current} / ${xp.total}`;
  document.getElementById("pp-xp-label")!.textContent    = allDone ? "ALL LESSONS COMPLETE" : "XP to next level";

  const ppLessons = document.getElementById("pp-lessons")!;
  let offset = 0;
  ppLessons.innerHTML = LESSONS.map((lesson, li) => {
    const lessonDone = lesson.steps.filter((_, i) => completedSteps.has(offset + i)).length;
    const isActive   = lessonOfStep(currentStep) === li;
    const isComplete = lessonDone === lesson.steps.length;
    const isLocked   = !isActive && !isComplete && lessonDone === 0 && li > lessonOfStep(currentStep);

    let cls = "pp-lesson-row";
    let state = "";
    let sub = `${lessonDone}/${lesson.steps.length} steps`;
    if (isComplete) { cls += " ppl-done"; state = "✓"; sub = "Complete"; }
    else if (isActive) { cls += " ppl-active"; state = "▶"; }
    else if (isLocked) { cls += " ppl-locked"; state = "🔒"; sub = "Locked"; }

    const firstStep = offset; // navigate to first step of lesson
    offset += lesson.steps.length;
    return `<div class="${cls}" data-step="${isLocked ? -1 : firstStep}">
      <span class="ppl-icon">${lesson.icon}</span>
      <div class="ppl-info">
        <div class="ppl-name">${lesson.name}</div>
        <div class="ppl-sub">${sub}</div>
      </div>
      <span class="ppl-state">${state}</span>
    </div>`;
  }).join("");

  ppLessons.querySelectorAll(".pp-lesson-row").forEach(el => {
    const step = parseInt((el as HTMLElement).dataset.step!);
    if (step >= 0) {
      el.addEventListener("click", () => {
        goToStep(step);
        panel.classList.add("hidden");
      });
    }
  });
}

document.getElementById("btn-progress")!.addEventListener("click", () => {
  updateProgressPanel();
  panel.classList.toggle("hidden");
});
document.getElementById("pp-close")!.addEventListener("click", () => panel.classList.add("hidden"));
panel.addEventListener("click", e => { if (e.target === panel) panel.classList.add("hidden"); });

// Review lessons button on graduation screen
document.getElementById("grad-review-btn")!.addEventListener("click", () => {
  // Move live2d canvas back to gengar-area
  const live2dCanvas = document.getElementById("live2d-canvas") as HTMLCanvasElement;
  const gengarArea   = document.getElementById("gengar-area")!;
  if (live2dCanvas.parentElement !== gengarArea) {
    gengarArea.appendChild(live2dCanvas);
    resizeLive2D(130, 155);
  }
  document.getElementById("graduation-overlay")!.classList.add("hidden");
  updateProgressPanel();
  panel.classList.remove("hidden");
});

// Chat with Groq
function removeOverlay() { document.querySelector(".chat-response-overlay")?.remove(); }
function showOverlay(html: string) {
  removeOverlay();
  const div = document.createElement("div");
  div.className = "chat-response-overlay";
  div.innerHTML = `<button class="close-btn">✕</button>${html}`;
  div.querySelector(".close-btn")!.addEventListener("click", () => div.remove());
  document.getElementById("app")!.appendChild(div);
}

async function sendMessage() {
  const msg = chatInput.value.trim();
  if (!msg) return;
  chatInput.value = "";
  chatInput.disabled = true;

  showOverlay(`<div style="padding:8px 0;font-size:13px;line-height:1.6">
    <p style="color:var(--purple-glow);font-weight:700;margin-bottom:8px">Genguru 👻</p>
    <p style="color:var(--muted);font-style:italic">Thinking...</p>
  </div>`);

  const step   = STEPS[currentStep];
  const lesson = LESSONS[lessonOfStep(currentStep)];

  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          {
            role: "system",
            content: `You are Genguru 👻, an energetic and friendly meme coin expert coach. The user is currently studying the lesson "${lesson.name}" on the topic "${step.title}". Give short, helpful answers (3-5 sentences max). Be casual, direct, and encouraging. Always end with your 👻 emoji.`,
          },
          { role: "user", content: msg },
        ],
        max_tokens: 250,
        temperature: 0.75,
      }),
    });

    if (!res.ok) throw new Error("api");
    const data  = await res.json();
    const reply = data.choices?.[0]?.message?.content?.trim() || "Hmm, I'm stumped! Try again 👻";

    showOverlay(`<div style="padding:8px 0;font-size:13px;line-height:1.7">
      <p style="color:var(--purple-glow);font-weight:700;margin-bottom:8px">Genguru 👻</p>
      <p>${reply}</p>
    </div>`);
  } catch {
    showOverlay(`<div style="padding:8px 0;font-size:13px;line-height:1.6">
      <p style="color:var(--purple-glow);font-weight:700;margin-bottom:8px">Genguru 👻</p>
      <p>Network hiccup! Keep going through the lessons — you're crushing it! 🚀</p>
    </div>`);
  }

  chatInput.disabled = false;
  chatInput.focus();
}

chatSend.addEventListener("click", sendMessage);
chatInput.addEventListener("keydown", e => { if (e.key === "Enter") sendMessage(); });

// Particles
function initParticles() {
  const canvas = document.getElementById("bg-canvas") as HTMLCanvasElement;
  const ctx = canvas.getContext("2d")!;
  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  resize();
  window.addEventListener("resize", resize);
  const particles = Array.from({ length: 60 }, () => ({
    x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight,
    r: Math.random() * 1.5 + 0.3, dx: (Math.random() - 0.5) * 0.25, dy: (Math.random() - 0.5) * 0.25,
    alpha: Math.random() * 0.4 + 0.1,
  }));
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
      p.x += p.dx; p.y += p.dy;
      if (p.x < 0) p.x = canvas.width;  if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(168,85,247,${p.alpha})`; ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
}

// Confetti
function launchConfetti() {
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999";
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d")!;
  const COLORS = ["#a855f7","#c084fc","#fbbf24","#f59e0b","#22c55e","#86efac","#f472b6","#ffffff","#60a5fa"];
  type Shape = "rect"|"circle"|"star";
  interface P { x:number;y:number;vx:number;vy:number;color:string;shape:Shape;size:number;rot:number;rotV:number;alpha:number;decay:number; }
  const particles: P[] = [];
  for (const c of [{x:0.05,a:-75},{x:0.95,a:-105},{x:0.3,a:-85},{x:0.7,a:-95}]) {
    for (let i = 0; i < 55; i++) {
      const spread = (Math.random()-0.5)*40;
      const rad = ((c.a+spread)*Math.PI)/180;
      const spd = 8+Math.random()*16;
      particles.push({ x:canvas.width*c.x, y:canvas.height+10, vx:Math.cos(rad)*spd, vy:Math.sin(rad)*spd,
        color:COLORS[Math.floor(Math.random()*COLORS.length)],
        shape:(["rect","rect","circle","star"] as Shape[])[Math.floor(Math.random()*4)],
        size:7+Math.random()*11, rot:Math.random()*Math.PI*2, rotV:(Math.random()-0.5)*0.25, alpha:1, decay:0.0025+Math.random()*0.004 });
    }
  }
  function star(r:number){ ctx.beginPath(); for(let i=0;i<10;i++){ const a=(i*Math.PI)/5-Math.PI/2; const ri=i%2===0?r:r*0.45; i===0?ctx.moveTo(ri*Math.cos(a),ri*Math.sin(a)):ctx.lineTo(ri*Math.cos(a),ri*Math.sin(a)); } ctx.closePath(); ctx.fill(); }
  function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    let alive=0;
    for(const p of particles){
      if(p.alpha<=0) continue; alive++;
      p.vy+=0.35; p.vx*=0.992; p.x+=p.vx; p.y+=p.vy; p.rot+=p.rotV; p.alpha-=p.decay;
      ctx.save(); ctx.globalAlpha=Math.max(0,p.alpha); ctx.translate(p.x,p.y); ctx.rotate(p.rot);
      ctx.fillStyle=p.color; ctx.shadowBlur=6; ctx.shadowColor=p.color;
      if(p.shape==="rect") ctx.fillRect(-p.size/2,-p.size/4,p.size,p.size/2);
      else if(p.shape==="circle"){ctx.beginPath();ctx.arc(0,0,p.size/2,0,Math.PI*2);ctx.fill();}
      else star(p.size/2);
      ctx.restore();
    }
    if(alive>0) requestAnimationFrame(draw); else canvas.remove();
  }
  draw();
}

// Intro cinematic
async function showIntroCinematic(canvas: HTMLCanvasElement): Promise<void> {
  const overlay    = document.getElementById("intro-overlay")!;
  const introWrap  = document.getElementById("intro-canvas-wrap")!;
  const titleEl    = document.getElementById("intro-title")!;

  introWrap.appendChild(canvas);
  await initLive2D(canvas);
  resizeLive2D(260, 300);

  return new Promise<void>(resolve => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      overlay.classList.add("fading");
      setTimeout(() => {
        overlay.classList.add("hidden");
        const gengarArea = document.getElementById("gengar-area")!;
        gengarArea.appendChild(canvas);
        resizeLive2D(130, 155);
        resolve();
      }, 700);
    };

    // Title typewriter starts when Gengar lands (~0.9s)
    setTimeout(() => typewrite(titleEl, "GENGURU", 90), 900);

    // Play the cinematic — auto-finish 0.8s after animation ends
    triggerIntroCinematic(() => setTimeout(finish, 800));

    // Tap anywhere to skip
    overlay.addEventListener("click", finish, { once: true });
  });
}

// Boot
async function boot() {
  initParticles();
  loadProgress();
  stepTotal.textContent = String(TOTAL);
  const live2dCanvas = document.getElementById("live2d-canvas") as HTMLCanvasElement;
  await showIntroCinematic(live2dCanvas);
  setPhaseExpression(Math.ceil((lessonOfStep(firstUncompleted()) + 1) / 2));
  await goToStep(firstUncompleted());
}

boot();
