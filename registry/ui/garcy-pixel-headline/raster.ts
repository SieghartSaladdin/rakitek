/** Alphabetic baseline of an inline element, via a zero-size marker. */
function baselineOf(el: Element): number {
  const marker = document.createElement("span");
  marker.style.cssText = "display:inline-block;width:0;height:0;padding:0;margin:0;vertical-align:baseline";
  el.append(marker);
  const top = marker.getBoundingClientRect().top;
  marker.remove();
  return top;
}

/**
 * Rasterise the laid-out words of `root` (skipping `[data-insert]`) at 2x and reveal them
 * through deterministic noise cells that refine 8 -> 4 -> 2 px. Resolves when complete.
 */
export function pixelReveal(root: HTMLElement, canvas: HTMLCanvasElement, duration: number, isStale: () => boolean) {
  const box = root.getBoundingClientRect();
  const w = Math.max(1, Math.ceil(box.width * 2));
  const h = Math.max(1, Math.ceil((box.height + 8) * 2));
  const buffer = document.createElement("canvas");
  buffer.width = canvas.width = w;
  buffer.height = canvas.height = h;
  const b = buffer.getContext("2d", { willReadFrequently: true });
  const ctx = canvas.getContext("2d");
  if (!b || !ctx) return Promise.resolve();
  const color = getComputedStyle(root).color;
  b.fillStyle = color;
  b.textBaseline = "alphabetic";
  root.querySelectorAll<HTMLElement>("[data-part]").forEach((part) => {
    const rect = part.getBoundingClientRect();
    const s = getComputedStyle(part);
    b.font = `${s.fontStyle} ${s.fontWeight} ${parseFloat(s.fontSize) * 2}px ${s.fontFamily}`;
    b.letterSpacing = `${parseFloat(s.letterSpacing) * 2 || 0}px`;
    const raw = part.textContent ?? "";
    const text = s.textTransform === "uppercase" ? raw.toUpperCase() : raw;
    const width = b.measureText(text).width;
    b.fillText(text, (rect.left - box.left) * 2 + (rect.width * 2 - width) / 2, (baselineOf(part) - box.top) * 2);
  });
  const source = b.getImageData(0, 0, w, h).data;
  const start = performance.now();
  return new Promise<void>((resolve) => {
    const draw = (now: number) => {
      if (isStale()) return resolve();
      const p = Math.min(1, (now - start) / duration);
      ctx.clearRect(0, 0, w, h);
      const size = p < 0.3 ? 8 : p < 0.65 ? 4 : 2;
      ctx.fillStyle = color;
      for (let y = 0; y < h; y += size) {
        for (let x = 0; x < w; x += size) {
          const alpha = source[(y * w + x) * 4 + 3];
          if (alpha && ((x * 17 + y * 31) % 101) / 101 < p) {
            ctx.globalAlpha = alpha / 255;
            ctx.fillRect(x, y, size, size);
          }
        }
      }
      ctx.globalAlpha = 1;
      if (p < 1) requestAnimationFrame(draw);
      else resolve();
    };
    requestAnimationFrame(draw);
  });
}
