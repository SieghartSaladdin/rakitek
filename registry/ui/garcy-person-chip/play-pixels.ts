import { applyTransform, baselineOf, clamp, ctx2d, ease, type Motion } from "./dom";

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
