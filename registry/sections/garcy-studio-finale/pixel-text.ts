import { applyTransform, baselineOf, clamp, ctx2d, ease, type Motion } from "./dom";

type RevealOptions = { duration?: number; stagger?: number; reduced?: boolean; exclude?: string | null };

/** Split text nodes into `[data-pixel-word]` spans so reveals follow the real wrapping. */
export function wrapWords(root: Element) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  nodes.forEach((node) => {
    const fragment = document.createDocumentFragment();
    (node.textContent ?? "").split(/(\s+)/).forEach((text) => {
      if (!text) return;
      if (/^\s+$/.test(text)) fragment.append(document.createTextNode(text));
      else {
        const span = document.createElement("span");
        span.dataset.pixelWord = "";
        span.textContent = text;
        fragment.append(span);
      }
    });
    node.replaceWith(fragment);
  });
}

/** Draw the laid-out words onto a canvas and reveal them line by line through noise cells. */
export function pixelReveal(element: HTMLElement, { duration = 1600, stagger = 0, reduced = false, exclude = null }: RevealOptions = {}) {
  element.querySelectorAll(":scope > canvas").forEach((c) => c.remove());
  const words = [...element.querySelectorAll<HTMLElement>("[data-pixel-word]")].filter((w) => !exclude || !w.closest(exclude));
  if (reduced || !words.length) {
    words.forEach((w) => { w.style.opacity = ""; });
    return () => {};
  }
  const rect = element.getBoundingClientRect(), scale = 2;
  const source = document.createElement("canvas"), canvas = document.createElement("canvas");
  source.width = canvas.width = Math.ceil(rect.width * scale);
  source.height = canvas.height = Math.ceil(rect.height * scale);
  if (!source.width || !source.height) return () => {};
  const ctx = ctx2d(source, { willReadFrequently: true }), out = ctx2d(canvas);
  canvas.className = "pixel-overlay";
  canvas.setAttribute("aria-hidden", "true");
  const lines: { y: number; height: number; words: HTMLElement[] }[] = [];
  words.forEach((word) => {
    const r = word.getBoundingClientRect(), s = getComputedStyle(word);
    let row = lines.find((l) => Math.abs(l.y - (r.top - rect.top)) < 4);
    if (!row) { row = { y: r.top - rect.top, height: r.height, words: [] }; lines.push(row); }
    row.words.push(word);
    ctx.font = `${s.fontStyle} ${s.fontWeight} ${parseFloat(s.fontSize) * scale}px ${s.fontFamily}`;
    ctx.letterSpacing = `${parseFloat(s.letterSpacing || "0") * scale || 0}px`;
    ctx.fillStyle = s.color;
    ctx.textBaseline = "alphabetic";
    const baseline = baselineOf(word);
    ctx.fillText(applyTransform(word.textContent ?? "", s.textTransform), (r.left - rect.left) * scale, (baseline - rect.top) * scale);
    word.style.opacity = "0";
  });
  lines.sort((a, b) => a.y - b.y);
  element.append(canvas);
  const data = ctx.getImageData(0, 0, source.width, source.height).data;
  let frame = 0, stopped = false;
  const start = performance.now();
  function draw(now: number) {
    if (stopped) return;
    out.clearRect(0, 0, canvas.width, canvas.height);
    let done = true;
    lines.forEach((line, i) => {
      const p = clamp((now - start - i * stagger) / duration);
      if (p === 1) { line.words.forEach((w) => { w.style.opacity = ""; }); return; }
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
  }
  frame = requestAnimationFrame(draw);
  return () => {
    stopped = true;
    cancelAnimationFrame(frame);
    canvas.remove();
    words.forEach((w) => { w.style.opacity = ""; });
  };
}

/** Pixel hover on the testimonial play square (drawn from the supplied play.svg). */
export function setupPixelPlay(button: HTMLElement, reducedMotion: Motion) {
  const image = button.querySelector<HTMLImageElement>(".play-square img");
  const canvas = button.querySelector<HTMLCanvasElement>(".play-pixels");
  if (!image || !canvas) return;
  const context = ctx2d(canvas), source = document.createElement("canvas");
  source.width = source.height = 90;
  const sourceContext = ctx2d(source, { willReadFrequently: true });
  let pixels: Uint8ClampedArray | undefined, frame = 0, amount = 0, hovered = false, focused = false;
  const ready = image.decode().then(() => {
    sourceContext.drawImage(image, 0, 0, 90, 90);
    pixels = sourceContext.getImageData(0, 0, 90, 90).data;
  }).catch(() => {});
  function draw(value: number, size: number) {
    if (!pixels) return;
    context.clearRect(0, 0, 90, 90);
    for (let y = 0; y < 90; y += size) for (let x = 0; x < 90; x += size) {
      const i = (Math.min(89, y + Math.floor(size / 2)) * 90 + Math.min(89, x + Math.floor(size / 2))) * 4;
      const brightness = pixels[i] / 255;
      context.fillStyle = `rgba(${pixels[i]},${pixels[i + 1]},${pixels[i + 2] * (1 - value) + brightness * 64 * value},${pixels[i + 3] / 255})`;
      context.fillRect(x, y, size, size);
    }
  }
  async function update() {
    const destination = hovered || focused ? 1 : 0;
    await ready;
    if (!pixels) return;
    cancelAnimationFrame(frame);
    button.classList.add("pixel-hover");
    const from = amount, start = performance.now();
    function tick(now: number) {
      const p = reducedMotion.matches ? 1 : clamp((now - start) / 650), eased = 1 - Math.pow(1 - p, 3);
      amount = from + (destination - from) * eased;
      draw(amount, p === 1 ? 1 : Math.max(2, Math.round(Math.sin(p * Math.PI) * 7)));
      if (p < 1) frame = requestAnimationFrame(tick);
      else if (destination === 0) button.classList.remove("pixel-hover");
    }
    frame = requestAnimationFrame(tick);
  }
  button.addEventListener("pointerenter", () => { hovered = true; update(); });
  button.addEventListener("pointerleave", () => { hovered = false; update(); });
  button.addEventListener("focus", () => { focused = button.matches(":focus-visible"); update(); });
  button.addEventListener("blur", () => { focused = false; update(); });
}

/** Swap two logo images vertically through a pixelated canvas transition. */
export function pixelLogoSwap(slot: HTMLElement, previous: HTMLElement, next: HTMLImageElement, shouldStop: () => boolean, onFinish: () => void) {
  const canvas = document.createElement("canvas"), buffer = document.createElement("canvas"), small = document.createElement("canvas");
  const width = slot.clientWidth, height = slot.clientHeight, ratio = 2;
  canvas.width = buffer.width = Math.ceil(width * ratio);
  canvas.height = buffer.height = Math.ceil(height * ratio);
  canvas.className = "logo-pixels";
  canvas.setAttribute("aria-hidden", "true");
  const context = ctx2d(canvas), paint = ctx2d(buffer), sample = ctx2d(small);
  let frame = 0, finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(frame);
    previous.remove();
    next.style.opacity = "";
    canvas.remove();
    onFinish();
  };
  if (!width) { requestAnimationFrame(finish); return finish; }
  const slotRect = slot.getBoundingClientRect();
  const bounds = (image: Element) => {
    const r = image.getBoundingClientRect();
    return { x: (r.left - slotRect.left) * ratio, y: (r.top - slotRect.top) * ratio, width: r.width * ratio, height: r.height * ratio };
  };
  const oldBox = bounds(previous), newBox = bounds(next);
  previous.style.opacity = next.style.opacity = "0";
  slot.append(canvas);
  const started = performance.now();
  function tick(now: number) {
    if (finished) return;
    const p = clamp((now - started) / 1000);
    if (p === 1 || shouldStop()) return finish();
    const movement = ease(p), block = Math.max(1, Math.round(Math.sin(p * Math.PI) * 8));
    paint.clearRect(0, 0, buffer.width, buffer.height);
    paint.drawImage(previous as HTMLImageElement, oldBox.x, oldBox.y - movement * height * ratio, oldBox.width, oldBox.height);
    paint.drawImage(next, newBox.x, newBox.y + (1 - movement) * height * ratio, newBox.width, newBox.height);
    small.width = Math.max(1, Math.ceil(buffer.width / block));
    small.height = Math.max(1, Math.ceil(buffer.height / block));
    sample.drawImage(buffer, 0, 0, small.width, small.height);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.imageSmoothingEnabled = false;
    context.drawImage(small, 0, 0, canvas.width, canvas.height);
    frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
  return finish;
}
