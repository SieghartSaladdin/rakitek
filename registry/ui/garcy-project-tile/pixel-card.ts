export interface PixelCard {
  /** Snapshot the card's media and laid-out text once. */
  prepare: () => Promise<void>;
  /** 0 = coarsest mosaic, 1 = the live card. */
  set: (progress: number) => void;
  /** Remove the overlay and show the live children again. */
  dispose: () => void;
}

const transform = (text: string, mode: string) => (mode === "uppercase" ? text.toLocaleUpperCase("en") : mode === "lowercase" ? text.toLocaleLowerCase("en") : text);

/**
 * Snapshot a card (media + laid-out text) into a canvas, then show it through a
 * coarse-to-fine mosaic (block = 28 * (1 - p)^2). Only the small mosaic is redrawn per frame.
 */
export function pixelCard(element: HTMLElement): PixelCard {
  const canvas = document.createElement("canvas");
  const source = document.createElement("canvas");
  const small = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.dataset.cardPixels = "";
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;z-index:4;pointer-events:none;image-rendering:pixelated";
  element.append(canvas);
  const ctx = canvas.getContext("2d");
  const paint = source.getContext("2d");
  const sample = small.getContext("2d");
  let last = -1;
  let ready = false;
  let resolving = false;
  const resolve = (on: boolean) => {
    if (on === resolving) return;
    resolving = on;
    for (const child of element.children) if (child !== canvas) (child as HTMLElement).style.visibility = on ? "hidden" : "";
  };

  async function prepare() {
    if (!paint) return;
    if (element.textContent?.trim()) await document.fonts.ready;
    const loaded = await Promise.all(
      [...element.querySelectorAll<HTMLImageElement | HTMLVideoElement>("img,video")].map(async (el) => {
        try {
          if (el instanceof HTMLImageElement) {
            // A lazy image inside an off-screen card would never load, so the snapshot would wait forever.
            if (el.loading === "lazy") el.loading = "eager";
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
      }),
    );
    const w = element.offsetWidth;
    const h = element.offsetHeight;
    if (!w || !h) return;
    source.width = canvas.width = w;
    source.height = canvas.height = h;
    paint.fillStyle = getComputedStyle(element).backgroundColor;
    paint.fillRect(0, 0, w, h);
    const rect = element.getBoundingClientRect();
    const sx = w / rect.width;
    const sy = h / rect.height;
    for (const item of loaded) {
      if (!item) continue;
      const r = item.el.getBoundingClientRect();
      const x = (r.left - rect.left) * sx, y = (r.top - rect.top) * sy, rw = r.width * sx, rh = r.height * sy;
      const iw = item.image.naturalWidth, ih = item.image.naturalHeight;
      if (!iw || !ih) continue;
      const style = getComputedStyle(item.el);
      const k = style.objectFit === "contain" ? Math.min(rw / iw, rh / ih) : Math.max(rw / iw, rh / ih);
      const [px = "50%", py = "50%"] = style.objectPosition.split(" ");
      const offset = (value: string, space: number) => (value.endsWith("%") ? (space * parseFloat(value)) / 100 : parseFloat(value) || 0);
      paint.save();
      paint.beginPath();
      paint.rect(x, y, rw, rh);
      paint.clip();
      try {
        paint.drawImage(item.image, x + offset(px, rw - iw * k), y + offset(py, rh - ih * k), iw * k, ih * k);
      } catch {
        /* undecodable media */
      }
      paint.restore();
    }
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const nodes: Text[] = [];
    while (walker.nextNode()) nodes.push(walker.currentNode as Text);
    for (const node of nodes) {
      const text = node.textContent ?? "";
      if (!text.trim() || !node.parentElement) continue;
      const style = getComputedStyle(node.parentElement);
      paint.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      paint.letterSpacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
      paint.fillStyle = style.color;
      paint.textBaseline = "alphabetic";
      // Measure each word's real baseline with a marker inserted at its end (text node is re-joined after).
      for (const match of [...text.matchAll(/\S+/g)].reverse()) {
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
        paint.fillText(transform(match[0], style.textTransform), (r.left - rect.left) * sx, (baseline - rect.top) * sy);
      }
    }
    ready = true;
    last = -1;
  }

  function set(progress: number) {
    if (ready && (element.offsetWidth !== source.width || element.offsetHeight !== source.height)) {
      canvas.style.opacity = "0";
      resolve(false);
      return;
    }
    const p = progress >= 0.995 ? 1 : Math.max(0, progress);
    canvas.style.opacity = String(Math.min(1, (1 - p) / 0.12));
    resolve(p < 0.88);
    if (p === 1 || !ready || !ctx || !sample) return;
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

  function dispose() {
    resolve(false);
    canvas.remove();
  }

  return { prepare, set, dispose };
}
