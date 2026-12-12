import { ENTRY_LOGO, ENTRY_PRELOAD } from "./content";
import { $, ctx2d, reducedMotion } from "./dom";
import { fontFamily, scope, win } from "./scope";
import { animateEntryBackground } from "./entry-background";
import { drawCover, orderedDither } from "./dither";
import { animateEntryLogo } from "./logo-animation";

type EntryOptions = {
  stage: HTMLElement;
  soundBytes: Promise<unknown>;
  onEnter: (sound: boolean) => Promise<void>;
};

/** Bounded loading reveal (dither steps 4→3→2px), then the still image, Lottie logo and enter buttons. */
export async function prepareEntry({ stage, soundBytes, onEnter }: EntryOptions) {
  const entry = $(".entry");
  const image = $<HTMLImageElement>(".entry-image");
  const canvas = $<HTMLCanvasElement>(".entry-dither");
  const spotlight = $<HTMLCanvasElement>(".entry-spotlight");
  const context = ctx2d(canvas, { willReadFrequently: true });
  const reduced = reducedMotion();
  const loadImage = (src: string, priority: "high" | "auto" = "auto") => {
    const asset = new Image();
    asset.fetchPriority = priority;
    asset.src = src;
    return asset.decode();
  };
  const assets: Promise<unknown>[] = [
    image.decode(),
    ...ENTRY_PRELOAD.map((src, i) => loadImage(src, i ? "auto" : "high")),
    document.fonts.load(`18px ${fontFamily("body")}`),
    document.fonts.load(`500 11px ${fontFamily("body")}`),
    document.fonts.load(`10px ${fontFamily("mono")}`),
    soundBytes,
  ];
  let completed = 0, resourcesReady = false, lastStep = -1;

  function drawDither(step: number, target = canvas) {
    const isSpotlight = target === spotlight;
    const ctx = isSpotlight ? ctx2d(target, { willReadFrequently: true }) : context;
    if (!image.naturalWidth) return;
    const pixel = isSpotlight ? 3 : [4, 3, 2][step];
    const width = Math.min(stage.clientWidth, 1600);
    target.width = Math.max(1, Math.ceil(width / pixel));
    target.height = Math.max(1, Math.ceil((width * stage.clientHeight) / stage.clientWidth / pixel));
    drawCover(ctx, image, target, stage);
    const frame = ctx.getImageData(0, 0, target.width, target.height);
    orderedDither(frame, isSpotlight ? 5 : [6, 12, 24][step], { gain: isSpotlight ? 1.14 : 1 });
    ctx.putImageData(frame, 0, 0);
  }

  // A slow or failed asset never traps the visitor behind the loader.
  let timeout = 0;
  Promise.race([
    Promise.allSettled(assets.map((p) => Promise.resolve(p).finally(() => { completed++; }))),
    new Promise((resolve) => { timeout = window.setTimeout(resolve, 4500); }),
  ]).then(() => { clearTimeout(timeout); resourcesReady = true; });

  const start = performance.now();
  await new Promise<void>((resolve) => {
    function frame(now: number) {
      const visual = Math.min(1, (now - start) / (reduced.matches ? 100 : 1600));
      const progress = Math.min(visual, resourcesReady ? 1 : (completed / assets.length) * 0.95);
      entry.style.setProperty("--load-progress", `${progress * 100}%`);
      const step = Math.min(2, Math.floor(progress * 3));
      if (!reduced.matches && image.complete && image.naturalWidth && step !== lastStep) {
        drawDither(step);
        lastStep = step;
        canvas.style.opacity = "1";
      }
      if (resourcesReady && visual === 1) return resolve();
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
  image.style.opacity = "1";
  const logo = $(".entry-logo");
  const disposeLogo = await animateEntryLogo(logo, reduced.matches).catch(() => {
    logo.innerHTML = `<img src="${ENTRY_LOGO.src}" alt="${ENTRY_LOGO.alt}" style="opacity:1">`;
    return undefined;
  });
  entry.classList.add("entry-ready");
  canvas.style.opacity = "0";
  // Bake the spotlight image once; pointer movement only moves the CSS mask.
  const renderSpotlight = () => {
    if (!entry.inert && !reduced.matches && matchMedia("(hover:hover) and (pointer:fine)").matches) drawDither(2, spotlight);
  };
  const observer = new ResizeObserver(renderSpotlight);
  observer.observe(stage);
  image.addEventListener("load", renderSpotlight);
  renderSpotlight();
  stage.dataset.phase = "entry";
  $(".entry-status").hidden = true;
  $(".entry-actions").hidden = false;
  let entered = false;
  const stopBackground = animateEntryBackground(image, canvas, stage, reduced);
  const enter = async (sound: boolean) => {
    if (entered) return;
    entered = true;
    stopBackground();
    observer.disconnect();
    image.removeEventListener("load", renderSpotlight);
    stage.dataset.phase = "starting";
    await onEnter(sound);
    entry.classList.add("leaving");
    entry.inert = true;
    const header = scope.root.querySelector<HTMLElement>(".site-header");
    if (header) header.inert = false;
    scope.root.querySelector<HTMLElement>(".opening")?.focus({ preventScroll: true });
    setTimeout(() => {
      entry.hidden = true;
      disposeLogo?.();
      canvas.width = canvas.height = spotlight.width = spotlight.height = 1;
    }, 750);
  };
  const confirmEntry = (consent: boolean) => {
    enter(true);
  };
  $(".enter-sound").addEventListener("click", () => confirmEntry(true));
  $(".enter-silent").addEventListener("click", () => confirmEntry(false));
}

/** Soft cursor spotlight shared by the loader and the dark scenes. */
export function setupSpotlight(stage: HTMLElement) {
  const fine = matchMedia("(hover:hover) and (pointer:fine)");
  const reduced = reducedMotion();
  const lights = [...stage.querySelectorAll<HTMLElement>(".spotlight,.entry-spotlight")];
  let left = stage.offsetLeft, top = stage.offsetTop;
  win.addEventListener("resize", () => { left = stage.offsetLeft; top = stage.offsetTop; });
  let scheduled = false, x = 0, y = 0;
  stage.addEventListener("pointermove", (event) => {
    if (!fine.matches || reduced.matches || event.pointerType !== "mouse") return;
    x = event.clientX - left;
    y = event.clientY - top;
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      lights.forEach((light) => {
        light.style.setProperty("--light-x", `${x}px`);
        light.style.setProperty("--light-y", `${y}px`);
      });
      if (stage.dataset.light !== "true") stage.dataset.light = "true";
      scheduled = false;
    });
  }, { passive: true });
  stage.addEventListener("pointerleave", () => { stage.dataset.light = "false"; });
}
