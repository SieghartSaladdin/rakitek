export const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

/** Draw `image` covering `target` (honouring the stage's --opening-position focal point). */
export function drawCover(ctx: CanvasRenderingContext2D, image: HTMLImageElement, target: HTMLCanvasElement, stage: HTMLElement) {
  const cover = Math.max(target.width / image.naturalWidth, target.height / image.naturalHeight);
  const w = image.naturalWidth * cover, h = image.naturalHeight * cover;
  const focal = parseFloat(getComputedStyle(stage).getPropertyValue("--opening-position")) / 100;
  ctx.drawImage(image, (target.width - w) * focal, (target.height - h) / 2, w, h);
}

/** Ordered (Bayer 4×4) dither with `levels` steps; `mono` blends toward grayscale, `gain` brightens. */
export function orderedDither(frame: ImageData, levels: number, { mono = 0, gain = 1 } = {}) {
  const { data, width, height } = frame;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const threshold = (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16 - 0.5;
      const gray = data[i] * 0.2126 + data[i + 1] * 0.7152 + data[i + 2] * 0.0722;
      for (let c = 0; c < 3; c++) {
        const value = (data[i + c] * (1 - mono) + gray * mono) * gain;
        data[i + c] = Math.max(0, Math.min(255, (Math.round((value / 255) * levels + threshold) / levels) * 255));
      }
    }
  }
}
