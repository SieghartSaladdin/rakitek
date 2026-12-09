type Visible = Element & { checkVisibility?: (o: object) => boolean };
const isVisible = (el: Element) => (el as Visible).checkVisibility?.({ checkOpacity: true, checkVisibilityCSS: true }) ?? true;

/**
 * Bounded raster "TV" transition: redraw the decoded media and laid-out words of the screen
 * behind the dialog into a canvas, then de-pixelate it with scanlines and a damped shake (720ms).
 */
export function screenRaster(target: HTMLElement | null, overlay: HTMLCanvasElement, background: string) {
  let frame = 0;
  const stop = () => {
    cancelAnimationFrame(frame);
    overlay.style.opacity = "0";
  };
  if (!target || matchMedia("(prefers-reduced-motion: reduce)").matches) return stop;
  const source = document.createElement("canvas");
  const small = document.createElement("canvas");
  const w = innerWidth, h = innerHeight, scale = Math.min(1, 1200 / w);
  source.width = overlay.width = Math.ceil(w * scale);
  source.height = overlay.height = Math.ceil(h * scale);
  const ctx = source.getContext("2d");
  const paint = overlay.getContext("2d");
  const sample = small.getContext("2d");
  if (!ctx || !paint || !sample) return stop;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, w, h);
  for (const el of target.querySelectorAll<HTMLImageElement | HTMLVideoElement | HTMLCanvasElement>("img,video,canvas")) {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height || r.bottom < 0 || r.top > h || r.right < 0 || r.left > w || !isVisible(el)) continue;
    try {
      ctx.save();
      ctx.beginPath();
      ctx.rect(r.left, r.top, r.width, r.height);
      ctx.clip();
      const iw = (el as HTMLVideoElement).videoWidth || (el as HTMLImageElement).naturalWidth || el.width;
      const ih = (el as HTMLVideoElement).videoHeight || (el as HTMLImageElement).naturalHeight || el.height;
      if (iw && ih) {
        const k = getComputedStyle(el).objectFit === "contain" ? Math.min(r.width / iw, r.height / ih) : Math.max(r.width / iw, r.height / ih);
        ctx.drawImage(el, r.left + (r.width - iw * k) / 2, r.top + (r.height - ih * k) / 2, iw * k, ih * k);
      }
    } catch {
      /* undecodable or cross-origin media */
    }
    ctx.restore();
  }
  const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
  let count = 0;
  while (walker.nextNode() && count < 500) {
    const node = walker.currentNode as Text, el = node.parentElement;
    if (!el || !node.textContent?.trim() || !isVisible(el)) continue;
    const style = getComputedStyle(el);
    for (const match of node.textContent.matchAll(/\S+/g)) {
      const range = document.createRange();
      range.setStart(node, match.index ?? 0);
      range.setEnd(node, (match.index ?? 0) + match[0].length);
      const r = range.getBoundingClientRect();
      if (!r.width || r.bottom < 0 || r.top > h) continue;
      ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      ctx.fillStyle = style.color;
      ctx.textBaseline = "top";
      ctx.fillText(style.textTransform === "uppercase" ? match[0].toUpperCase() : match[0], r.left, r.top);
      count++;
    }
  }
  const scan = getComputedStyle(overlay).borderTopColor;
  const start = performance.now();
  overlay.style.opacity = "1";
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / 720);
    const block = Math.round(2 + 30 * Math.sin(p * Math.PI * 0.7));
    small.width = Math.max(1, Math.ceil(source.width / block));
    small.height = Math.max(1, Math.ceil(source.height / block));
    sample.drawImage(source, 0, 0, small.width, small.height);
    paint.imageSmoothingEnabled = false;
    paint.clearRect(0, 0, overlay.width, overlay.height);
    paint.drawImage(small, 0, 0, overlay.width, overlay.height);
    paint.fillStyle = scan;
    for (let y = 0; y < overlay.height; y += 4) paint.fillRect(0, y, overlay.width, 1);
    overlay.style.opacity = String(1 - p);
    overlay.style.transform = `translateX(${Math.sin(p * 55) * (1 - p) * 8}px)`;
    if (p < 1) frame = requestAnimationFrame(tick);
    else stop();
  };
  frame = requestAnimationFrame(tick);
  return stop;
}
