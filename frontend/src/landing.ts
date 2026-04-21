import * as PIXI from "pixi.js";
import { Live2DModel } from "pixi-live2d-display/cubism4";

declare global {
  interface Window { PIXI: typeof PIXI; }
}
window.PIXI = PIXI;
Live2DModel.registerTicker(PIXI.Ticker);

async function initLandingLive2D(): Promise<PIXI.Application | null> {
  const canvas = document.getElementById("landing-canvas") as HTMLCanvasElement;
  if (!canvas) return null;

  const app = new PIXI.Application({
    view: canvas,
    width: canvas.offsetWidth || 480,
    height: canvas.offsetHeight || 640,
    backgroundAlpha: 0,
    antialias: true,
    resolution: Math.min(window.devicePixelRatio || 1, 2),
    autoDensity: true,
  });

  try {
    const model = await Live2DModel.from("/Gengar/Gengar.model3.json", {
      autoInteract: false,
    }) as any;

    const scale = Math.min(
      (app.screen.width * 0.88) / model.width,
      (app.screen.height * 0.88) / model.height
    );
    model.scale.set(scale);
    model.anchor.set(0.5, 1);
    model.x = app.screen.width * 0.5;
    model.y = app.screen.height;

    app.stage.addChild(model);

    const core = model.internalModel?.coreModel;
    const set = (id: string, v: number) => {
      try { core?.setParameterValueById(id, v); } catch { /* ignore */ }
    };

    // Happy welcoming expression
    set("ParamEyeLSmile", 0.7);
    set("ParamEyeRSmile", 0.7);
    set("ParamCheek", 0.5);
    set("BigMouthEXP", 0.35);

    // Pointer follow
    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const dx = (e.clientX - cx) / (window.innerWidth * 0.5);
      const dy = (e.clientY - cy) / (window.innerHeight * 0.5);
      model.focus(
        app.screen.width * 0.5 + dx * app.screen.width * 0.3,
        app.screen.height * 0.4 + dy * app.screen.height * 0.2
      );
    };
    document.addEventListener("pointermove", onPointerMove);

    // Idle: breathing scale + gentle head sway
    let t = 0;
    app.ticker.add(() => {
      t += 0.012;
      const s = scale * (1 + Math.sin(t) * 0.014);
      model.scale.set(s);
      set("ParamAngleY", Math.sin(t * 0.35) * 4);
      set("ParamBodyAngleY", Math.sin(t * 0.28) * 2.5);
      set("ParamAngleZ", Math.sin(t * 0.22) * 1.5);
    });

    // Occasional blink + tongue tease
    const randomAnim = () => {
      const delay = 3000 + Math.random() * 5000;
      setTimeout(() => {
        const r = Math.random();
        if (r < 0.5) {
          // Quick blink
          set("ParamEyeLOpen", 0);
          set("ParamEyeROpen", 0);
          setTimeout(() => {
            set("ParamEyeLOpen", 1);
            set("ParamEyeROpen", 1);
          }, 120);
        } else {
          // Tongue tease
          set("TongueOut", 0.8);
          set("Tongue1side", 0.8);
          set("BigMouthEXP", 0.7);
          setTimeout(() => {
            set("TongueOut", 0);
            set("Tongue1side", 0);
            set("BigMouthEXP", 0.35);
          }, 900);
        }
        randomAnim();
      }, delay);
    };
    randomAnim();

    return app;
  } catch (err) {
    console.error("[Landing Live2D] Failed to load Gengar:", err);
    const fallback = document.getElementById("landing-mascot-fallback");
    if (fallback) (fallback as HTMLElement).style.display = "flex";
    return app;
  }
}

async function bootLanding() {
  const landing = document.getElementById("landing");
  const enterBtn = document.getElementById("landing-enter");
  if (!landing || !enterBtn) return;

  // Landing Live2D (canvas may not exist if replaced by image — safe to ignore)
  const pixiApp = await initLandingLive2D();

  enterBtn.addEventListener("click", () => {
    document.dispatchEvent(new CustomEvent("landing:exit"));
    landing.style.transition = "opacity 0.7s ease";
    landing.style.opacity = "0";
    setTimeout(() => {
      landing.remove();
      if (pixiApp) pixiApp.destroy(false);
    }, 720);
  });

  // ── Tester modal ────────────────────────────────────────────────────────
  const modal     = document.getElementById("tester-modal");
  const modalClose = document.getElementById("tester-modal-close");
  const modalCanvas = document.getElementById("tester-live2d") as HTMLCanvasElement;
  let testerApp: PIXI.Application | null = null;

  async function openTesterModal() {
    if (!modal) return;
    modal.classList.add("open");

    if (!testerApp && modalCanvas) {
      testerApp = new PIXI.Application({
        view: modalCanvas,
        width: 280,
        height: 360,
        backgroundAlpha: 0,
        antialias: true,
        resolution: Math.min(window.devicePixelRatio || 1, 2),
        autoDensity: true,
      });

      try {
        const model = await Live2DModel.from("/Gengar/Gengar.model3.json", {
          autoInteract: false,
        }) as any;

        const scale = Math.min(280 * 0.9 / model.width, 360 * 0.9 / model.height);
        model.scale.set(scale);
        model.anchor.set(0.5, 1);
        model.x = 140;
        model.y = 360;
        testerApp.stage.addChild(model);

        const core = model.internalModel?.coreModel;
        const set = (id: string, v: number) => { try { core?.setParameterValueById(id, v); } catch {} };
        set("ParamEyeLSmile", 0.8);
        set("ParamEyeRSmile", 0.8);
        set("ParamCheek", 0.6);
        set("BigMouthEXP", 0.4);

        let t = 0;
        testerApp.ticker.add(() => {
          t += 0.015;
          model.scale.set(scale * (1 + Math.sin(t) * 0.012));
          set("ParamAngleY", Math.sin(t * 0.35) * 4);
        });

        modalCanvas.addEventListener("pointermove", (e) => {
          const rect = modalCanvas.getBoundingClientRect();
          const dx = (e.clientX - rect.left - 140) / 140;
          const dy = (e.clientY - rect.top  - 180) / 180;
          model.focus(140 + dx * 60, 180 + dy * 40);
        });
      } catch { /* ignore */ }
    }
  }

  function closeTesterModal() {
    if (!modal) return;
    modal.classList.remove("open");
  }

  // Click on any .lp-gplay button opens the modal
  document.querySelectorAll(".lp-gplay").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openTesterModal();
    });
  });

  modalClose?.addEventListener("click", closeTesterModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeTesterModal();
  });
}

bootLanding();
