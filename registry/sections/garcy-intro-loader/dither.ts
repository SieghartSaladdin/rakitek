const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

/** Draw `image` covering `target`, honouring a horizontal focal point (0..1). */
export function drawCover(ctx: CanvasRenderingContext2D, image: HTMLImageElement, target: HTMLCanvasElement, focal: number) {
  const cover = Math.max(target.width / image.naturalWidth, target.height / image.naturalHeight);
  const w = image.naturalWidth * cover;
  const h = image.naturalHeight * cover;
  ctx.drawImage(image, (target.width - w) * focal, (target.height - h) / 2, w, h);
}

/** Ordered (Bayer 4x4) dither with `levels` steps; `mono` blends toward grey, `gain` brightens. */
export function orderedDither(frame: ImageData, levels: number, { mono = 0, gain = 1 } = {}) {
  const { data, width, height } = frame;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const threshold = (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16 - 0.5;
      const grey = data[i] * 0.2126 + data[i + 1] * 0.7152 + data[i + 2] * 0.0722;
      for (let c = 0; c < 3; c++) {
        const value = (data[i + c] * (1 - mono) + grey * mono) * gain;
        data[i + c] = Math.max(0, Math.min(255, (Math.round((value / 255) * levels + threshold) / levels) * 255));
      }
    }
  }
}

/** Render one dithered frame of `image` into `canvas` at `pixel` px cells. */
export function ditherFrame(canvas: HTMLCanvasElement, image: HTMLImageElement, stage: HTMLElement, pixel: number, levels: number, focal: number, opts?: { mono?: number; gain?: number }) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx || !image.naturalWidth) return;
  const width = Math.min(stage.clientWidth, 1600);
  canvas.width = Math.max(1, Math.ceil(width / pixel));
  canvas.height = Math.max(1, Math.ceil((width * stage.clientHeight) / stage.clientWidth / pixel));
  drawCover(ctx, image, canvas, focal);
  try {
    const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
    orderedDither(frame, levels, opts);
    ctx.putImageData(frame, 0, 0);
  } catch {
    /* cross-origin image without CORS: keep the plain mosaic */
  }
}

/** Slow ambient mosaic over the still: alternately refines and coarsens. Returns a stop function. */
export function ambientMosaic(canvas: HTMLCanvasElement, image: HTMLImageElement, stage: HTMLElement, focal: number) {
  let frame = 0;
  let previous = 0;
  let changed = 0;
  let from = 0;
  let target = 0.45;
  let amount = 0;
  let duration = 2600;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const tick = (now: number) => {
    if (!document.hidden && !reduced.matches && image.naturalWidth > 0 && now - previous > 65) {
      previous = now;
      if (!changed) changed = now;
      const p = Math.min(1, (now - changed) / duration);
      amount = from + (target - from) * (p * p * (3 - 2 * p));
      if (p === 1) {
        from = amount;
        target = target > 0.3 ? 0.12 + Math.random() * 0.08 : 0.36 + Math.random() * 0.14;
        changed = now;
        duration = 1800 + Math.random() * 3400;
      }
      if (amount < 0.035) canvas.style.opacity = "0";
      else {
        const levels = Math.max(1, Math.round(18 * (1 - amount) ** 2));
        const mono = levels <= 2 ? 1 : Math.max(0, (amount - 0.65) / 0.35);
        const block = Math.max(2, Math.round(2 + amount * 10));
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (ctx) {
          canvas.width = Math.ceil(Math.min(stage.clientWidth, 1440) / block);
          canvas.height = Math.ceil((canvas.width * stage.clientHeight) / stage.clientWidth);
          drawCover(ctx, image, canvas, focal);
          try {
            const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
            orderedDither(pixels, levels, { mono });
            ctx.putImageData(pixels, 0, 0);
          } catch {
            /* cross-origin image without CORS: keep the plain mosaic */
          }
        }
        canvas.style.opacity = String(Math.min(1, amount * 5));
      }
    }
    frame = requestAnimationFrame(tick);
  };
  const visibility = () => {
    if (document.hidden) canvas.style.opacity = "0";
    else previous = performance.now();
  };
  document.addEventListener("visibilitychange", visibility);
  canvas.dataset.ambient = "";
  frame = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(frame);
    document.removeEventListener("visibilitychange", visibility);
    delete canvas.dataset.ambient;
  };
}
