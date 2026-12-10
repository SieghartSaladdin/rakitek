/**
 * Pixel hover on the play key: the key is sampled at 90px and redrawn through cells that grow
 * and shrink (up to 7px) over 650ms while its blue channel warms toward the highlight.
 */
export function pixelPlay(button: HTMLElement, svg: SVGSVGElement, canvas: HTMLCanvasElement) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const context = canvas.getContext("2d");
  const source = document.createElement("canvas");
  source.width = source.height = 90;
  const sourceContext = source.getContext("2d", { willReadFrequently: true });
  let pixels: Uint8ClampedArray | undefined;
  let frame = 0;
  let amount = 0;
  let hovered = false;
  let focused = false;
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("color", getComputedStyle(svg).color);
  svg.querySelectorAll("path").forEach((path, i) => clone.querySelectorAll("path")[i]?.setAttribute("fill", getComputedStyle(path).fill));
  const image = new Image();
  image.src = `data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(clone))}`;
  const ready = image
    .decode()
    .then(() => {
      sourceContext?.drawImage(image, 0, 0, 90, 90);
      pixels = sourceContext?.getImageData(0, 0, 90, 90).data;
    })
    .catch(() => undefined);
  const draw = (value: number, size: number) => {
    if (!pixels || !context) return;
    context.clearRect(0, 0, 90, 90);
    for (let y = 0; y < 90; y += size) {
      for (let x = 0; x < 90; x += size) {
        const i = (Math.min(89, y + Math.floor(size / 2)) * 90 + Math.min(89, x + Math.floor(size / 2))) * 4;
        const brightness = pixels[i] / 255;
        context.fillStyle = `rgba(${pixels[i]},${pixels[i + 1]},${pixels[i + 2] * (1 - value) + brightness * 64 * value},${pixels[i + 3] / 255})`;
        context.fillRect(x, y, size, size);
      }
    }
  };
  const update = async () => {
    const destination = hovered || focused ? 1 : 0;
    await ready;
    if (!pixels) return;
    cancelAnimationFrame(frame);
    button.dataset.pixelHover = "";
    const from = amount;
    const start = performance.now();
    const tick = (now: number) => {
      const p = reduced.matches ? 1 : Math.min(1, Math.max(0, (now - start) / 650));
      amount = from + (destination - from) * (1 - Math.pow(1 - p, 3));
      draw(amount, p === 1 ? 1 : Math.max(2, Math.round(Math.sin(p * Math.PI) * 7)));
      if (p < 1) frame = requestAnimationFrame(tick);
      else if (destination === 0) delete button.dataset.pixelHover;
    };
    frame = requestAnimationFrame(tick);
  };
  const enter = () => ((hovered = true), void update());
  const leave = () => ((hovered = false), void update());
  const focus = () => ((focused = button.matches(":focus-visible")), void update());
  const blur = () => ((focused = false), void update());
  button.addEventListener("pointerenter", enter);
  button.addEventListener("pointerleave", leave);
  button.addEventListener("focus", focus);
  button.addEventListener("blur", blur);
  return () => {
    cancelAnimationFrame(frame);
    button.removeEventListener("pointerenter", enter);
    button.removeEventListener("pointerleave", leave);
    button.removeEventListener("focus", focus);
    button.removeEventListener("blur", blur);
  };
}
