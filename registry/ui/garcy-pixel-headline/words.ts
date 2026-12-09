const clamp = (v: number) => Math.min(1, Math.max(0, v));

function baselineOf(el: Element): number {
  const marker = document.createElement("span");
  marker.style.cssText = "display:inline-block;width:0;height:0;padding:0;margin:0;vertical-align:baseline";
  el.append(marker);
  const top = marker.getBoundingClientRect().top;
  marker.remove();
  return top;
}

const transform = (text: string, mode: string) => (mode === "uppercase" ? text.toLocaleUpperCase("en") : mode === "lowercase" ? text.toLocaleLowerCase("en") : text);

export interface PixelWordsOptions {
  /** Per-line reveal time in ms. */
  duration?: number;
  /** Delay between consecutive lines in ms. */
  stagger?: number;
  /** Word spans to rasterise; each one is hidden until its line resolves. */
  selector?: string;
  /** Words inside this selector are skipped (e.g. an insert that animates on its own). */
  exclude?: string | null;
  reduced?: boolean;
}

/**
 * Draw the laid-out words of `element` onto a 2x canvas and reveal them line by line through
 * deterministic noise cells that refine 8 -> 4 -> 2 px. Returns a cancel function.
 */
export function pixelRevealWords(element: HTMLElement, { duration = 1600, stagger = 0, selector = "[data-pixel-word]", exclude = null, reduced = false }: PixelWordsOptions = {}) {
  element.querySelectorAll(":scope > canvas[data-pixel-overlay]").forEach((c) => c.remove());
  const words = [...element.querySelectorAll<HTMLElement>(selector)].filter((w) => !exclude || !w.closest(exclude));
  if (reduced || !words.length) {
    words.forEach((w) => (w.style.opacity = ""));
    return () => undefined;
  }
  const rect = element.getBoundingClientRect();
  const scale = 2;
  const source = document.createElement("canvas");
  const canvas = document.createElement("canvas");
  source.width = canvas.width = Math.ceil(rect.width * scale);
  source.height = canvas.height = Math.ceil(rect.height * scale);
  const ctx = source.getContext("2d", { willReadFrequently: true });
  const out = canvas.getContext("2d");
  if (!source.width || !source.height || !ctx || !out) return () => undefined;
  canvas.dataset.pixelOverlay = "";
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
  const lines: { y: number; height: number; words: HTMLElement[] }[] = [];
  words.forEach((word) => {
    const r = word.getBoundingClientRect();
    const s = getComputedStyle(word);
    let row = lines.find((l) => Math.abs(l.y - (r.top - rect.top)) < 4);
    if (!row) {
      row = { y: r.top - rect.top, height: r.height, words: [] };
      lines.push(row);
    }
    row.words.push(word);
    ctx.font = `${s.fontStyle} ${s.fontWeight} ${parseFloat(s.fontSize) * scale}px ${s.fontFamily}`;
    ctx.letterSpacing = `${parseFloat(s.letterSpacing || "0") * scale || 0}px`;
    ctx.fillStyle = s.color;
    ctx.textBaseline = "alphabetic";
    ctx.fillText(transform(word.textContent ?? "", s.textTransform), (r.left - rect.left) * scale, (baselineOf(word) - rect.top) * scale);
    word.style.opacity = "0";
  });
  lines.sort((a, b) => a.y - b.y);
  element.append(canvas);
  const data = ctx.getImageData(0, 0, source.width, source.height).data;
  let frame = 0;
  let stopped = false;
  const start = performance.now();
  const draw = (now: number) => {
    if (stopped) return;
    out.clearRect(0, 0, canvas.width, canvas.height);
    let done = true;
    lines.forEach((line, i) => {
      const p = clamp((now - start - i * stagger) / duration);
      if (p === 1) {
        line.words.forEach((w) => (w.style.opacity = ""));
        return;
      }
      done = false;
      const step = p < 0.3 ? 8 : p < 0.65 ? 4 : 2;
      const yEnd = Math.min(canvas.height, (line.y + line.height) * scale);
      for (let y = Math.max(0, Math.floor(line.y * scale)); y < yEnd; y += step) {
        for (let x = 0; x < canvas.width; x += step) {
          const o = (y * canvas.width + x) * 4;
          if (data[o + 3] && ((x * 17 + y * 31) % 101) / 101 < p) {
            out.fillStyle = `rgba(${data[o]},${data[o + 1]},${data[o + 2]},${data[o + 3] / 255})`;
            out.fillRect(x, y, step, step);
          }
        }
      }
    });
    if (!done) frame = requestAnimationFrame(draw);
    else canvas.remove();
  };
  frame = requestAnimationFrame(draw);
  return () => {
    stopped = true;
    cancelAnimationFrame(frame);
    canvas.remove();
    words.forEach((w) => (w.style.opacity = ""));
  };
}
