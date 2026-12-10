/**
 * Rasterise the finished wordmark SVG once; a mouse hover pixelates it (420ms, up to 15px blocks)
 * and leaving resolves it back (950ms), both with an ease-out cubic. Returns a dispose fn.
 */
export async function pixelHover(container: HTMLElement, svg: SVGSVGElement): Promise<() => void> {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  const box = svg.viewBox.baseVal;
  clone.setAttribute("width", String(Math.ceil(box.width)));
  clone.setAttribute("height", String(Math.ceil(box.height)));
  clone.style.cssText = "";
  const image = new Image();
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)], { type: "image/svg+xml" }));
  try {
    image.src = url;
    await image.decode();
  } catch {
    return () => undefined;
  } finally {
    URL.revokeObjectURL(url);
  }
  const canvas = document.createElement("canvas");
  const small = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.hidden = true;
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;image-rendering:pixelated";
  container.append(canvas);
  const ctx = canvas.getContext("2d");
  const sample = small.getContext("2d");
  let frame = 0;
  let value = 0;
  const draw = () => {
    if (!ctx || !sample) return;
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.ceil(container.clientWidth * ratio);
    canvas.height = Math.ceil(container.clientHeight * ratio);
    const block = 1 + value * 14;
    small.width = Math.max(1, Math.round(canvas.width / block));
    small.height = Math.max(1, Math.round(canvas.height / block));
    sample.drawImage(image, 0, 0, small.width, small.height);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(small, 0, 0, canvas.width, canvas.height);
  };
  const animate = (target: number) => {
    cancelAnimationFrame(frame);
    const from = value;
    const start = performance.now();
    canvas.hidden = false;
    svg.style.opacity = "0";
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / (target ? 420 : 950));
      value = from + (target - from) * (1 - (1 - p) ** 3);
      draw();
      if (p < 1) frame = requestAnimationFrame(tick);
      else if (!target) {
        canvas.hidden = true;
        svg.style.opacity = "";
      }
    };
    frame = requestAnimationFrame(tick);
  };
  const enter = (event: PointerEvent) => {
    if (event.pointerType === "mouse") animate(1);
  };
  const leave = () => animate(0);
  container.addEventListener("pointerenter", enter);
  container.addEventListener("pointerleave", leave);
  return () => {
    cancelAnimationFrame(frame);
    container.removeEventListener("pointerenter", enter);
    container.removeEventListener("pointerleave", leave);
    canvas.remove();
    svg.style.opacity = "";
  };
}
