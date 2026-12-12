import { ctx2d, type Motion } from "./dom";

type Visible = Element & { checkVisibility?: (o: object) => boolean };
const isVisible = (el: Element) => (el as Visible).checkVisibility?.({ checkOpacity: true, checkVisibilityCSS: true }) ?? true;

/** Bounded raster "TV" transition: redraw already-decoded media and laid-out text, then de-pixelate. */
export function menuDisruption(stage: HTMLElement | null, dialog: HTMLElement, reduced: Motion) {
  const overlay = document.createElement("canvas");
  overlay.className = "menu-raster";
  overlay.setAttribute("aria-hidden", "true");
  dialog.prepend(overlay);
  const source = document.createElement("canvas"), small = document.createElement("canvas");
  let frame = 0;
  function stop() { cancelAnimationFrame(frame); overlay.style.opacity = "0"; }
  function play() {
    stop();
    if (reduced.matches || !stage) return;
    const w = innerWidth, h = innerHeight, scale = Math.min(1, 1200 / w);
    source.width = Math.ceil(w * scale); source.height = Math.ceil(h * scale);
    overlay.width = source.width; overlay.height = source.height;
    const ctx = ctx2d(source);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.fillStyle = "#191919";
    ctx.fillRect(0, 0, w, h);
    for (const el of stage.querySelectorAll<HTMLImageElement | HTMLVideoElement | HTMLCanvasElement>("img,video,canvas")) {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height || r.bottom < 0 || r.top > h || r.right < 0 || r.left > w || !isVisible(el)) continue;
      try {
        ctx.save();
        ctx.beginPath(); ctx.rect(r.left, r.top, r.width, r.height); ctx.clip();
        const iw = (el as HTMLVideoElement).videoWidth || (el as HTMLImageElement).naturalWidth || el.width;
        const ih = (el as HTMLVideoElement).videoHeight || (el as HTMLImageElement).naturalHeight || el.height;
        if (iw && ih) {
          const k = getComputedStyle(el).objectFit === "contain" ? Math.min(r.width / iw, r.height / ih) : Math.max(r.width / iw, r.height / ih);
          ctx.drawImage(el, r.left + (r.width - iw * k) / 2, r.top + (r.height - ih * k) / 2, iw * k, ih * k);
        }
      } catch { /* undecodable media */ }
      ctx.restore();
    }
    const walker = document.createTreeWalker(stage, NodeFilter.SHOW_TEXT);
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
    const paint = ctx2d(overlay), sample = ctx2d(small), start = performance.now();
    overlay.style.opacity = "1";
    function tick(now: number) {
      const p = Math.min(1, (now - start) / 720), block = Math.round(2 + 30 * Math.sin(p * Math.PI * 0.7));
      small.width = Math.max(1, Math.ceil(source.width / block));
      small.height = Math.max(1, Math.ceil(source.height / block));
      sample.drawImage(source, 0, 0, small.width, small.height);
      paint.imageSmoothingEnabled = false;
      paint.clearRect(0, 0, overlay.width, overlay.height);
      paint.drawImage(small, 0, 0, overlay.width, overlay.height);
      paint.fillStyle = "rgba(0,0,0,.18)";
      for (let y = 0; y < overlay.height; y += 4) paint.fillRect(0, y, overlay.width, 1);
      overlay.style.opacity = String(1 - p);
      overlay.style.transform = `translateX(${Math.sin(p * 55) * (1 - p) * 8}px)`;
      if (p < 1) frame = requestAnimationFrame(tick);
      else stop();
    }
    frame = requestAnimationFrame(tick);
  }
  return { play, stop };
}

/** Pixel-dissolve the floppy while the visitor types a query. */
export function pixelFloppy(element: HTMLElement, reduced: Motion) {
  const model = element.querySelector<HTMLElement>(".floppy-model");
  let frame = 0;
  return (hidden: boolean) => {
    cancelAnimationFrame(frame);
    if (reduced.matches || !model) return;
    const start = performance.now();
    function tick(now: number) {
      const p = Math.min(1, (now - start) / 480), cut = hidden ? p : 1 - p, size = 16;
      let cells = "";
      for (let y = 0; y < 19; y++) for (let x = 0; x < 18; x++) {
        if (((x * 73 + y * 137) % 101) / 101 > cut * 0.97) cells += `<rect x="${x * size}" y="${y * size}" width="${size}" height="${size}" fill="white"/>`;
      }
      model!.style.maskImage = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="288" height="304">${cells}</svg>`)}")`;
      model!.style.maskSize = "100% 100%";
      if (p < 1) frame = requestAnimationFrame(tick);
      else model!.style.maskImage = "";
    }
    frame = requestAnimationFrame(tick);
  };
}
