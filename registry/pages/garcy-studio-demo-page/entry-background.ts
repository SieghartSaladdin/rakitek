import { ctx2d, type Motion } from "./dom";
import { drawCover, orderedDither } from "./dither";
import { doc } from "./scope";

/** Slowly changing mosaic over the loader still: randomized refinement and coarsening. */
export function animateEntryBackground(image: HTMLImageElement, canvas: HTMLCanvasElement, stage: HTMLElement, reduced: Motion) {
  const context = ctx2d(canvas, { willReadFrequently: true });
  let frame = 0, stopped = false, previous = 0, changed = 0, from = 0, target = 0.45, amount = 0, duration = 2600;
  canvas.classList.add("ambient-dither");
  function tick(now: number) {
    if (stopped) return;
    if (!document.hidden && !reduced.matches && image.complete && image.naturalWidth > 0 && now - previous > 65) {
      previous = now;
      if (!changed) changed = now;
      const p = Math.min(1, (now - changed) / duration), e = p * p * (3 - 2 * p);
      amount = from + (target - from) * e;
      if (p === 1) {
        from = amount;
        target = target > 0.3 ? 0.12 + Math.random() * 0.08 : 0.36 + Math.random() * 0.14;
        changed = now;
        duration = 1800 + Math.random() * 3400;
      }
      if (amount < 0.035) canvas.style.opacity = "0";
      else {
        const block = Math.max(2, Math.round(2 + amount * 10));
        canvas.width = Math.ceil(Math.min(stage.clientWidth, 1440) / block);
        canvas.height = Math.ceil((canvas.width * stage.clientHeight) / stage.clientWidth);
        drawCover(context, image, canvas, stage);
        const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
        const levels = Math.max(1, Math.round(18 * (1 - amount) ** 2));
        const mono = levels <= 2 ? 1 : Math.max(0, (amount - 0.65) / 0.35);
        orderedDither(pixels, levels, { mono });
        context.putImageData(pixels, 0, 0);
        canvas.style.opacity = String(Math.min(1, amount * 5));
      }
    }
    frame = requestAnimationFrame(tick);
  }
  function visibility() {
    cancelAnimationFrame(frame);
    if (document.hidden || reduced.matches || stage.dataset.motionPaused === "true") canvas.style.opacity = "0";
    else if (!stopped) {
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  doc.addEventListener("visibilitychange", visibility);
  reduced.addEventListener("change", visibility);
  stage.addEventListener("motionchange", visibility);
  visibility();
  return () => {
    stopped = true;
    cancelAnimationFrame(frame);
    doc.removeEventListener("visibilitychange", visibility);
    reduced.removeEventListener("change", visibility);
    stage.removeEventListener("motionchange", visibility);
    canvas.classList.remove("ambient-dither");
  };
}
