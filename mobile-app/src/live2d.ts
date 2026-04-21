import * as PIXI from "pixi.js";
import { Live2DModel } from "pixi-live2d-display/cubism4";

declare global {
  interface Window { PIXI: typeof PIXI; }
}

window.PIXI = PIXI;
Live2DModel.registerTicker(PIXI.Ticker);

let model: InstanceType<typeof Live2DModel> | null = null;
let app: PIXI.Application | null = null;
let naturalW = 0, naturalH = 0, breathingBaseScale = 1;

export async function initLive2D(canvas: HTMLCanvasElement): Promise<void> {
  app = new PIXI.Application({
    view: canvas,
    width: canvas.offsetWidth || 220,
    height: canvas.offsetHeight || 260,
    backgroundAlpha: 0,
    antialias: true,
    resolution: Math.min(window.devicePixelRatio || 1, 2),
    autoDensity: true,
  });

  try {
    model = await Live2DModel.from("/Gengar/Gengar.model3.json", {
      autoInteract: false,
    }) as InstanceType<typeof Live2DModel>;

    naturalW = (model as any).width;
    naturalH = (model as any).height;
    const scale = Math.min(
      (app.screen.width * 0.95) / naturalW,
      (app.screen.height * 0.95) / naturalH
    );
    breathingBaseScale = scale;
    (model as any).scale.set(scale);
    (model as any).anchor.set(0.5, 1);
    (model as any).x = app.screen.width * 0.55;
    (model as any).y = app.screen.height;

    app.stage.addChild(model as any);

    // Follow pointer from parent document
    document.addEventListener("pointermove", (e) => {
      if (!model || !app) return;
      const rect = canvas.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const dx = (e.clientX - cx) / (window.innerWidth * 0.5);
      const dy = (e.clientY - cy) / (window.innerHeight * 0.5);
      (model as any).focus(
        app.screen.width * 0.5 + dx * app.screen.width * 0.3,
        app.screen.height * 0.4 + dy * app.screen.height * 0.2
      );
    });

    // Idle breathing animation via slight scale pulse
    let t = 0;
    app.ticker.add(() => {
      t += 0.015;
      const s = breathingBaseScale * (1 + Math.sin(t) * 0.012);
      (model as any).scale.set(s);
    });

  } catch (err) {
    console.error("[Live2D] Failed to load Gengar:", err);
    // Graceful fallback — just hide the canvas
    canvas.style.display = "none";
  }
}

/** Trigger a mouth-open motion to simulate speech */
export function triggerSpeech(): void {
  if (!model) return;
  try {
    (model as any).internalModel?.motionManager?.stopAllMotions();
  } catch { /* ignore */ }
}

/** Full celebration sequence when token is launched 🚀 */
export function triggerLaunchCelebration(): void {
  if (!model || !app) return;
  try {
    const core = (model as any).internalModel?.coreModel;
    if (!core) return;

    const set = (id: string, v: number) => { try { core.setParameterValueById(id, v); } catch { } };
    const ticker = app!.ticker;

    let elapsed = 0;
    // Total: 4 seconds of celebration
    // 0.0–0.5s  → snap look LEFT (at the phone result)
    // 0.5–1.5s  → big smile + tongue + eyes + cheeks
    // 1.5–2.0s  → tongue back in, look back
    // 2.0–2.8s  → happy smile bounce x2
    // 2.8–4.0s  → fade back to neutral

    const anim = (delta: number) => {
      elapsed += delta * (1000 / 60);
      const t = elapsed / 1000; // seconds

      if (t < 0.5) {
        // Look hard left at the phone container
        const p = t / 0.5;
        set("ParamAngleX",    -25 * p);
        set("ParamBodyAngleX", -10 * p);
        set("ParamEyeBallX",  -1 * p);

      } else if (t < 1.5) {
        // Peak celebration: tongue, big smile, eye smile, cheeks
        const p = Math.min((t - 0.5) / 0.3, 1);
        set("ParamAngleX",     -25);
        set("ParamBodyAngleX", -10);
        set("TongueOut",        p);
        set("Tongue1side",      p);
        set("Tongue2Side",      p);
        set("BigMouthEXP",      p * 0.8);
        set("ParamMouthOpenY",  p * 0.9);
        set("ParamEyeLSmile",   p);
        set("ParamEyeRSmile",   p);
        set("ParamCheek",       p);
        set("ParamBrowLY",      p * 0.5);
        set("ParamBrowRY",      p * 0.5);

      } else if (t < 2.0) {
        // Tongue back, still smiling at phone
        const p = 1 - (t - 1.5) / 0.5;
        set("TongueOut",       p);
        set("Tongue1side",     p);
        set("Tongue2Side",     p);
        set("BigMouthEXP",     p * 0.8);
        set("ParamMouthOpenY", p * 0.9);
        set("ParamEyeLSmile",  1);
        set("ParamEyeRSmile",  1);
        set("ParamCheek",      1);
        set("ParamAngleX",    -25);

      } else if (t < 3.2) {
        // Happy bounce: look slightly left, nod twice
        const bounce = Math.sin((t - 2.0) * Math.PI * 2.5) * 0.4;
        set("ParamAngleX",    -15 + bounce * 5);
        set("ParamAngleY",     bounce * 8);
        set("ParamAngleZ",     bounce * 4);
        set("ParamBodyAngleY", bounce * 4);
        set("ParamEyeLSmile",  1);
        set("ParamEyeRSmile",  1);
        set("ParamCheek",      0.8);
        set("TongueOut",       0);
        set("BigMouthEXP",     0.3 + Math.abs(bounce) * 0.4);
        set("ParamMouthOpenY", 0.4 + Math.abs(bounce) * 0.3);

      } else if (t < 4.0) {
        // Fade back to neutral
        const p = 1 - (t - 3.2) / 0.8;
        set("ParamAngleX",    -15 * p);
        set("ParamAngleY",     0);
        set("ParamAngleZ",     0);
        set("ParamBodyAngleX", -10 * p);
        set("ParamEyeLSmile",  p);
        set("ParamEyeRSmile",  p);
        set("ParamCheek",      p * 0.8);
        set("BigMouthEXP",     p * 0.3);
        set("ParamMouthOpenY", p * 0.4);

      } else {
        // Reset all
        ["ParamAngleX","ParamAngleY","ParamAngleZ","ParamBodyAngleX","ParamBodyAngleY",
         "ParamBodyAngleZ","TongueOut","Tongue1side","Tongue2Side","BigMouthEXP",
         "ParamMouthOpenY","ParamEyeLSmile","ParamEyeRSmile","ParamCheek",
         "ParamBrowLY","ParamBrowRY","ParamEyeBallX"].forEach(id => set(id, 0));
        ticker.remove(anim);
      }
    };

    ticker.add(anim);
  } catch { /* ignore */ }
}

/** Phase complete — big zoom celebration with 6 seconds of animation */
export function triggerPhaseCompleteCelebration(): void {
  if (!model || !app) return;
  try {
    const core = (model as any).internalModel?.coreModel;
    if (!core) return;

    const set = (id: string, v: number) => { try { core.setParameterValueById(id, v); } catch { } };
    const ticker = app!.ticker;

    let elapsed = 0;

    const anim = (delta: number) => {
      elapsed += delta * (1000 / 60);
      const t = elapsed / 1000;

      if (t < 0.4) {
        // Wide-eyed shock look forward
        const p = t / 0.4;
        set("ParamEyeLOpen", 1 + p * 0.5);
        set("ParamEyeROpen", 1 + p * 0.5);
        set("ParamAngleY",   p * 10);
        set("ParamBodyAngleY", p * 5);
      } else if (t < 1.5) {
        // BIG smile + tongue + cheeks + bounce
        const p = Math.min((t - 0.4) / 0.4, 1);
        set("TongueOut",         p);
        set("Tongue1side",       p);
        set("Tongue2Side",       p);
        set("BigMouthEXP",       p * 0.9);
        set("ParamMouthOpenY",   p);
        set("ParamEyeLSmile",    p);
        set("ParamEyeRSmile",    p);
        set("ParamCheek",        p);
        set("ParamBrowLY",       p * 0.6);
        set("ParamBrowRY",       p * 0.6);
        set("ParamAngleY",       10);
      } else if (t < 3.5) {
        // Happy bouncing nod
        const bounce = Math.sin((t - 1.5) * Math.PI * 2.2) * 0.5;
        set("ParamAngleX",    bounce * 8);
        set("ParamAngleY",    5 + bounce * 5);
        set("ParamAngleZ",    bounce * 6);
        set("ParamBodyAngleX", bounce * 4);
        set("ParamBodyAngleY", bounce * 3);
        set("ParamEyeLSmile",  1);
        set("ParamEyeRSmile",  1);
        set("ParamCheek",      0.9);
        set("TongueOut",       Math.max(0, 0.4 + bounce * 0.3));
        set("BigMouthEXP",     0.5 + Math.abs(bounce) * 0.4);
        set("ParamMouthOpenY", 0.6 + Math.abs(bounce) * 0.3);
        set("ParamBrowLY",     0.4 + Math.abs(bounce) * 0.2);
        set("ParamBrowRY",     0.4 + Math.abs(bounce) * 0.2);
      } else if (t < 5.0) {
        // Fade back to neutral
        const p = 1 - (t - 3.5) / 1.5;
        set("ParamAngleX",    0);
        set("ParamAngleY",    5 * p);
        set("ParamAngleZ",    0);
        set("ParamBodyAngleX", 0);
        set("ParamBodyAngleY", p * 3);
        set("ParamEyeLSmile",  p);
        set("ParamEyeRSmile",  p);
        set("ParamCheek",      p * 0.9);
        set("TongueOut",       p * 0.3);
        set("BigMouthEXP",     p * 0.4);
        set("ParamMouthOpenY", p * 0.5);
        set("ParamBrowLY",     p * 0.3);
        set("ParamBrowRY",     p * 0.3);
      } else {
        ["ParamAngleX","ParamAngleY","ParamAngleZ","ParamBodyAngleX","ParamBodyAngleY",
         "ParamBodyAngleZ","TongueOut","Tongue1side","Tongue2Side","BigMouthEXP",
         "ParamMouthOpenY","ParamEyeLSmile","ParamEyeRSmile","ParamCheek",
         "ParamEyeLOpen","ParamEyeROpen",
         "ParamBrowLY","ParamBrowRY","ParamEyeBallX"].forEach(id => set(id, 0));
        ticker.remove(anim);
      }
    };

    ticker.add(anim);
  } catch { /* ignore */ }
}

/** Set a persistent idle expression based on the current phase */
export function setPhaseExpression(phase: number): void {
  if (!model || !app) return;
  try {
    const core = (model as any).internalModel?.coreModel;
    if (!core) return;

    const set = (id: string, v: number) => { try { core.setParameterValueById(id, v); } catch { } };

    // Reset first
    ["ParamEyeLOpen","ParamEyeROpen","ParamEyeLSmile","ParamEyeRSmile",
     "ParamCheek","ParamBrowLY","ParamBrowRY","BigMouthEXP",
     "ParamMouthOpenY","ParamAngleX","ParamAngleY"].forEach(id => set(id, 0));

    if (phase === 3) {
      // Phase 3 — focused dev: eyes wide open, brows slightly raised, confident
      set("ParamEyeLOpen",  1.4);
      set("ParamEyeROpen",  1.4);
      set("ParamBrowLY",    0.4);
      set("ParamBrowRY",    0.4);
      set("ParamAngleY",    6);
      set("BigMouthEXP",    0.2);
    } else if (phase === 4) {
      // Phase 4 — long-term survival: eyes open, determined look
      set("ParamEyeLOpen",  1.3);
      set("ParamEyeROpen",  1.3);
      set("ParamEyeLSmile", 0.4);
      set("ParamEyeRSmile", 0.4);
      set("ParamBrowLY",    0.3);
      set("ParamBrowRY",    0.3);
      set("ParamAngleY",    4);
      set("BigMouthEXP",    0.2);
    } else if (phase === 5) {
      // Phase 5 — partnerships: eyes open, confident smile, engaged look
      set("ParamEyeLOpen",  1.4);
      set("ParamEyeROpen",  1.4);
      set("ParamEyeLSmile", 0.6);
      set("ParamEyeRSmile", 0.6);
      set("ParamCheek",     0.4);
      set("ParamBrowLY",    0.4);
      set("ParamBrowRY",    0.4);
      set("ParamAngleY",    5);
      set("BigMouthEXP",    0.3);
    } else if (phase === 6) {
      // Phase 6 — community/ecosystem: warm open eyes, big smile, welcoming
      set("ParamEyeLOpen",  1.4);
      set("ParamEyeROpen",  1.4);
      set("ParamEyeLSmile", 0.7);
      set("ParamEyeRSmile", 0.7);
      set("ParamCheek",     0.6);
      set("ParamBrowLY",    0.4);
      set("ParamBrowRY",    0.4);
      set("BigMouthEXP",    0.4);
      set("ParamMouthOpenY", 0.2);
    } else if (phase === 7) {
      // Phase 7 — tokenomics/money: sharp eyes, focused, serious vibe
      set("ParamEyeLOpen",  1.5);
      set("ParamEyeROpen",  1.5);
      set("ParamEyeLSmile", 0.3);
      set("ParamEyeRSmile", 0.3);
      set("ParamBrowLY",    0.5);
      set("ParamBrowRY",    0.5);
      set("ParamAngleY",    8);
      set("BigMouthEXP",    0.15);
    } else if (phase === 8) {
      // Phase 8 — graduation: eyes open wide, biggest smile, full celebration
      set("ParamEyeLOpen",  1.5);
      set("ParamEyeROpen",  1.5);
      set("ParamEyeLSmile", 0.9);
      set("ParamEyeRSmile", 0.9);
      set("ParamCheek",     0.8);
      set("ParamBrowLY",    0.5);
      set("ParamBrowRY",    0.5);
      set("BigMouthEXP",    0.5);
      set("ParamMouthOpenY", 0.3);
    }
    // Phase 1 & 2 → default idle (closed/natural eyes, no override)
  } catch { /* ignore */ }
}

/** GRADUATION — epic 8-second full celebration, only for Phase 8 finish */
export function triggerGraduationCelebration(): void {
  if (!model || !app) return;
  try {
    const core = (model as any).internalModel?.coreModel;
    if (!core) return;
    const set = (id: string, v: number) => { try { core.setParameterValueById(id, v); } catch {} };
    const ticker = app!.ticker;
    let elapsed = 0;

    const anim = (delta: number) => {
      elapsed += delta * (1000 / 60);
      const t = elapsed / 1000;

      if (t < 0.3) {
        // Shock — eyes blow wide open
        const p = t / 0.3;
        set("ParamEyeLOpen",  1 + p * 0.8);
        set("ParamEyeROpen",  1 + p * 0.8);
        set("ParamAngleY",    p * 18);
        set("ParamBrowLY",    p * 0.9);
        set("ParamBrowRY",    p * 0.9);

      } else if (t < 1.0) {
        // Explosion of joy
        const p = Math.min((t - 0.3) / 0.35, 1);
        set("ParamEyeLOpen",  1.8);
        set("ParamEyeROpen",  1.8);
        set("TongueOut",      p);
        set("Tongue1side",    p);
        set("Tongue2Side",    p);
        set("BigMouthEXP",    p);
        set("ParamMouthOpenY", p);
        set("ParamEyeLSmile", p);
        set("ParamEyeRSmile", p);
        set("ParamCheek",     p);
        set("ParamBrowLY",    0.9);
        set("ParamBrowRY",    0.9);
        set("ParamAngleY",    18);

      } else if (t < 5.5) {
        // Long wild happy bounce with tongue
        const bounce = Math.sin((t - 1.0) * Math.PI * 3.0) * 0.65;
        set("ParamAngleX",     bounce * 14);
        set("ParamAngleY",     8 + bounce * 7);
        set("ParamAngleZ",     bounce * 10);
        set("ParamBodyAngleX", bounce * 6);
        set("ParamBodyAngleY", bounce * 5);
        set("ParamEyeLOpen",   1.7);
        set("ParamEyeROpen",   1.7);
        set("ParamEyeLSmile",  1);
        set("ParamEyeRSmile",  1);
        set("ParamCheek",      1);
        set("TongueOut",       Math.max(0, 0.6 + bounce * 0.3));
        set("BigMouthEXP",     0.8 + Math.abs(bounce) * 0.2);
        set("ParamMouthOpenY", 0.7 + Math.abs(bounce) * 0.25);
        set("ParamBrowLY",     0.7 + Math.abs(bounce) * 0.2);
        set("ParamBrowRY",     0.7 + Math.abs(bounce) * 0.2);

      } else if (t < 8.0) {
        // Gentle fade into proud graduation expression
        const p = 1 - (t - 5.5) / 2.5;
        set("ParamAngleX",     0);
        set("ParamAngleY",     8 * p);
        set("ParamAngleZ",     0);
        set("ParamBodyAngleX", 0);
        set("ParamBodyAngleY", 0);
        set("ParamEyeLOpen",   1.5);
        set("ParamEyeROpen",   1.5);
        set("ParamEyeLSmile",  0.9);
        set("ParamEyeRSmile",  0.9);
        set("ParamCheek",      0.8);
        set("TongueOut",       p * 0.3);
        set("BigMouthEXP",     0.4 + p * 0.1);
        set("ParamMouthOpenY", 0.2 + p * 0.1);
        set("ParamBrowLY",     0.5);
        set("ParamBrowRY",     0.5);

      } else {
        // Settle into graduation idle
        set("ParamEyeLOpen",   1.5);
        set("ParamEyeROpen",   1.5);
        set("ParamEyeLSmile",  0.9);
        set("ParamEyeRSmile",  0.9);
        set("ParamCheek",      0.8);
        set("ParamBrowLY",     0.5);
        set("ParamBrowRY",     0.5);
        set("BigMouthEXP",     0.5);
        set("ParamMouthOpenY", 0.3);
        set("TongueOut",       0);
        ticker.remove(anim);
      }
    };

    ticker.add(anim);
  } catch {}
}

/** Cinematic intro — Gengar flies in from below then celebrates */
export function triggerIntroCinematic(onComplete: () => void): void {
  if (!model || !app) { setTimeout(onComplete, 100); return; }
  try {
    const core = (model as any).internalModel?.coreModel;
    if (!core) { setTimeout(onComplete, 100); return; }

    const set = (id: string, v: number) => { try { core.setParameterValueById(id, v); } catch {} };
    const ticker = app!.ticker;
    let elapsed = 0;

    const startY = app.screen.height * 1.7;
    const endY   = app.screen.height;
    (model as any).y = startY;

    const anim = (delta: number) => {
      elapsed += delta * (1000 / 60);
      const t = elapsed / 1000;

      if (t < 0.85) {
        // ── fly in from below ──
        const p = t / 0.85;
        const e = 1 - Math.pow(1 - p, 3); // easeOutCubic
        (model as any).y = startY + (endY - startY) * e;
        set("ParamEyeLOpen", 1.5 * Math.min(p * 2, 1));
        set("ParamEyeROpen", 1.5 * Math.min(p * 2, 1));
        set("ParamBrowLY",   0.7 * p);
        set("ParamBrowRY",   0.7 * p);
        set("ParamAngleY",   18 * p);

      } else if (t < 1.7) {
        // ── land + burst of joy ──
        const p = Math.min((t - 0.85) / 0.45, 1);
        (model as any).y = endY + Math.sin((t - 0.85) * Math.PI * 4) * 10;
        set("ParamEyeLOpen",   1.5);
        set("ParamEyeROpen",   1.5);
        set("TongueOut",       p);
        set("Tongue1side",     p);
        set("Tongue2Side",     p);
        set("BigMouthEXP",     p * 0.9);
        set("ParamMouthOpenY", p);
        set("ParamEyeLSmile",  p);
        set("ParamEyeRSmile",  p);
        set("ParamCheek",      p);
        set("ParamBrowLY",     0.7 + p * 0.2);
        set("ParamBrowRY",     0.7 + p * 0.2);
        set("ParamAngleY",     18 - p * 8);

      } else if (t < 3.6) {
        // ── float happily ──
        const b = Math.sin((t - 1.7) * Math.PI * 2.1) * 0.55;
        (model as any).y = endY - 6 + b * 15;
        set("ParamAngleX",     b * 12);
        set("ParamAngleY",     6 + b * 5);
        set("ParamAngleZ",     b * 7);
        set("ParamBodyAngleX", b * 5);
        set("ParamEyeLOpen",   1.5);
        set("ParamEyeROpen",   1.5);
        set("ParamEyeLSmile",  1);
        set("ParamEyeRSmile",  1);
        set("ParamCheek",      1);
        set("TongueOut",       Math.max(0, 0.55 + b * 0.3));
        set("BigMouthEXP",     0.7 + Math.abs(b) * 0.25);
        set("ParamMouthOpenY", 0.75 + Math.abs(b) * 0.2);
        set("ParamBrowLY",     0.75 + Math.abs(b) * 0.2);
        set("ParamBrowRY",     0.75 + Math.abs(b) * 0.2);

      } else if (t < 4.4) {
        // ── settle to ready pose ──
        const p = (t - 3.6) / 0.8;
        (model as any).y = endY;
        set("TongueOut",       Math.max(0, 0.5 * (1 - p)));
        set("BigMouthEXP",     Math.max(0, 0.6 * (1 - p)));
        set("ParamMouthOpenY", Math.max(0, 0.6 * (1 - p)));
        set("ParamEyeLSmile",  Math.max(0, 1 - p));
        set("ParamEyeRSmile",  Math.max(0, 1 - p));
        set("ParamCheek",      Math.max(0, 1 - p));
        set("ParamEyeLOpen",   1.5 - p * 0.2);
        set("ParamEyeROpen",   1.5 - p * 0.2);
        set("ParamAngleX",     0); set("ParamAngleY", 0); set("ParamAngleZ", 0);
        set("ParamBodyAngleX", 0);
        set("ParamBrowLY",     Math.max(0, 0.6 * (1 - p)));
        set("ParamBrowRY",     Math.max(0, 0.6 * (1 - p)));

      } else {
        // ── done ──
        (model as any).y = endY;
        ["ParamAngleX","ParamAngleY","ParamAngleZ","ParamBodyAngleX",
         "TongueOut","Tongue1side","Tongue2Side","BigMouthEXP","ParamMouthOpenY",
         "ParamEyeLSmile","ParamEyeRSmile","ParamCheek","ParamBrowLY","ParamBrowRY"
        ].forEach(id => set(id, 0));
        set("ParamEyeLOpen", 1.3);
        set("ParamEyeROpen", 1.3);
        ticker.remove(anim);
        onComplete();
      }
    };

    ticker.add(anim);
  } catch { setTimeout(onComplete, 100); }
}

/** Resize the Live2D canvas and reposition the model */
export function resizeLive2D(w: number, h: number): void {
  if (!app || !model) return;
  try {
    app.renderer.resize(w, h);
    if (naturalW > 0 && naturalH > 0) {
      const scale = Math.min((w * 0.92) / naturalW, (h * 0.92) / naturalH);
      breathingBaseScale = scale;
      (model as any).scale.set(scale);
    }
    (model as any).x = w * 0.55;
    (model as any).y = h;
  } catch { /* ignore */ }
}

/** Stick tongue out for ~2 seconds (wallet connected celebration) */
export function triggerTongue(): void {
  if (!model) return;
  try {
    const core = (model as any).internalModel?.coreModel;
    if (!core) return;

    let elapsed = 0;
    const duration = 2000;
    const ticker = app!.ticker;

    const anim = (delta: number) => {
      elapsed += delta * (1000 / 60);
      const progress = Math.min(elapsed / duration, 1);
      // Ease in-out: ramp up then down
      const v = progress < 0.5
        ? progress * 2
        : (1 - progress) * 2;

      try {
        core.setParameterValueById("TongueOut",  v);
        core.setParameterValueById("Tongue1side", v);
        core.setParameterValueById("Tongue2Side", v);
        core.setParameterValueById("BigMouthEXP", v * 0.6);
        core.setParameterValueById("ParamMouthOpenY", v * 0.8);
      } catch { /* param may not exist */ }

      if (progress >= 1) {
        ticker.remove(anim);
        // Reset params
        try {
          core.setParameterValueById("TongueOut",  0);
          core.setParameterValueById("Tongue1side", 0);
          core.setParameterValueById("Tongue2Side", 0);
          core.setParameterValueById("BigMouthEXP", 0);
          core.setParameterValueById("ParamMouthOpenY", 0);
        } catch { /* ignore */ }
      }
    };

    ticker.add(anim);
  } catch { /* ignore */ }
}
