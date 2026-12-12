import { applyTransform, ctx2d } from "./dom";

export type PixelCard = { prepare: () => Promise<void>; set: (progress: number) => void };

/**
 * Snapshot a card (media + laid-out text) once into a canvas, then reveal it
 * through a coarse-to-fine mosaic. Scrolling only redraws the small mosaic.
 */
export function pixelCard(element: HTMLElement): PixelCard {
  const canvas = document.createElement("canvas");
  const source = document.createElement("canvas");
  const small = document.createElement("canvas");
  canvas.className = "card-pixels";
  canvas.setAttribute("aria-hidden", "true");
  element.append(canvas);
  const ctx = ctx2d(canvas), paint = ctx2d(source), sample = ctx2d(small);
  let last = -1, ready = false;

  async function prepare() {
    if (element.textContent?.trim()) await document.fonts.ready;
    const media = [...element.querySelectorAll<HTMLImageElement | HTMLVideoElement>("img,video")].map(async (el) => {
      try {
        // Decode the live image itself so the <img> is ready to paint when revealed.
        if (el instanceof HTMLImageElement) {
          await el.decode();
          return { el, image: el };
        }
        const image = new Image();
        image.src = el.poster;
        await image.decode();
        return { el, image };
      } catch {
        return null;
      }
    });
    const loaded = await Promise.all(media);
    const w = element.offsetWidth, h = element.offsetHeight;
    if (!w || !h) return;
    source.width = canvas.width = w;
    source.height = canvas.height = h;
    paint.fillStyle = getComputedStyle(element).backgroundColor;
    paint.fillRect(0, 0, w, h);
    const rect = element.getBoundingClientRect(), sx = w / rect.width, sy = h / rect.height;
    for (const item of loaded) {
      if (!item) continue;
      const r = item.el.getBoundingClientRect();
      const x = (r.left - rect.left) * sx, y = (r.top - rect.top) * sy, rw = r.width * sx, rh = r.height * sy;
      const iw = item.image.naturalWidth, ih = item.image.naturalHeight;
      if (!iw || !ih) continue;
      const style = getComputedStyle(item.el), contain = style.objectFit === "contain";
      const k = contain ? Math.min(rw / iw, rh / ih) : Math.max(rw / iw, rh / ih);
      const [px = "50%", py = "50%"] = style.objectPosition.split(" ");
      const offset = (value: string, space: number) => (value.endsWith("%") ? (space * parseFloat(value)) / 100 : parseFloat(value) || 0);
      paint.save();
      paint.beginPath();
      paint.rect(x, y, rw, rh);
      paint.clip();
      paint.drawImage(item.image, x + offset(px, rw - iw * k), y + offset(py, rh - ih * k), iw * k, ih * k);
      paint.restore();
    }
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const nodes: Text[] = [];
    while (walker.nextNode()) nodes.push(walker.currentNode as Text);
    for (const node of nodes) {
      if (!node.textContent?.trim() || !node.parentElement) continue;
      const style = getComputedStyle(node.parentElement);
      paint.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      paint.letterSpacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
      paint.fillStyle = style.color;
      paint.textBaseline = "alphabetic";
      // Measure each word's real baseline with a marker inserted at its end.
      for (const match of [...node.textContent.matchAll(/\S+/g)].reverse()) {
        const index = match.index ?? 0;
        const range = document.createRange();
        range.setStart(node, index);
        range.setEnd(node, index + match[0].length);
        const r = range.getBoundingClientRect();
        const marker = document.createElement("span");
        marker.style.cssText = "display:inline-block;width:0;height:0;padding:0;margin:0;vertical-align:baseline";
        range.collapse(false);
        range.insertNode(marker);
        const baseline = marker.getBoundingClientRect().top;
        const tail = marker.nextSibling;
        marker.remove();
        if (tail?.nodeType === Node.TEXT_NODE) {
          node.appendData((tail as Text).data);
          tail.remove();
        }
        paint.fillText(applyTransform(match[0], style.textTransform), (r.left - rect.left) * sx, (baseline - rect.top) * sy);
      }
    }
    ready = true;
    last = -1;
  }

  function set(progress: number) {
    if (ready && (element.offsetWidth !== source.width || element.offsetHeight !== source.height)) {
      canvas.style.opacity = "0";
      element.classList.toggle("card-resolving", false);
      return;
    }
    const p = progress >= 0.995 ? 1 : Math.max(0, progress);
    canvas.style.opacity = String(Math.min(1, (1 - p) / 0.12));
    element.classList.toggle("card-resolving", p < 0.88);
    if (p === 1 || !ready) return;
    const block = Math.max(1, Math.round(28 * (1 - p) ** 2));
    if (block === last) return;
    last = block;
    small.width = Math.max(1, Math.ceil(source.width / block));
    small.height = Math.max(1, Math.ceil(source.height / block));
    sample.drawImage(source, 0, 0, small.width, small.height);
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(small, 0, 0, canvas.width, canvas.height);
  }

  return { prepare, set };
}

/** Mouse drag-to-scroll for horizontal strips (touch keeps native scrolling). */
export function draggableStrip(strip: HTMLElement) {
  let pointer: number | null = null, start = 0, left = 0, moved = 0;
  strip.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch") { moved = 0; return; }
    if (e.button !== 0) return;
    pointer = e.pointerId; start = e.clientX; left = strip.scrollLeft; moved = 0;
  });
  strip.addEventListener("pointermove", (e) => {
    if (e.pointerId !== pointer) return;
    moved = Math.abs(e.clientX - start);
    if (moved > 6) {
      strip.setPointerCapture(pointer);
      strip.scrollLeft = left + start - e.clientX;
    }
  });
  const release = () => { pointer = null; };
  strip.addEventListener("pointerup", release);
  strip.addEventListener("pointercancel", release);
  strip.addEventListener("lostpointercapture", release);
  strip.addEventListener("click", (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, { capture: true });
  strip.addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    strip.scrollBy({ left: e.key === "ArrowLeft" ? -290 : 290, behavior: "smooth" });
  });
}
