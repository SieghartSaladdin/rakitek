import { ditherFrame } from "./dither";

/**
 * Baked dithered copy of the still (3px cells, 5 levels, +14% gain) revealed through a soft
 * 240px mask that follows the mouse. Pointer moves only update CSS variables. Returns a dispose fn.
 */
export function entrySpotlight(root: HTMLElement, canvas: HTMLCanvasElement, image: HTMLImageElement, focal: number) {
  const fine = matchMedia("(hover:hover) and (pointer:fine)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const render = () => {
    if (!reduced.matches && fine.matches && image.naturalWidth) ditherFrame(canvas, image, root, 3, 5, focal, { gain: 1.14 });
  };
  const observer = new ResizeObserver(render);
  observer.observe(root);
  render();
  let scheduled = false;
  let frame = 0;
  let x = 0;
  let y = 0;
  const move = (event: PointerEvent) => {
    if (!fine.matches || reduced.matches || event.pointerType !== "mouse") return;
    const box = root.getBoundingClientRect();
    x = event.clientX - box.left;
    y = event.clientY - box.top;
    if (scheduled) return;
    scheduled = true;
    frame = requestAnimationFrame(() => {
      root.style.setProperty("--light-x", `${x}px`);
      root.style.setProperty("--light-y", `${y}px`);
      root.dataset.light = "true";
      scheduled = false;
    });
  };
  const leave = () => {
    root.dataset.light = "false";
  };
  root.addEventListener("pointermove", move, { passive: true });
  root.addEventListener("pointerleave", leave);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    root.removeEventListener("pointermove", move);
    root.removeEventListener("pointerleave", leave);
    canvas.width = canvas.height = 1;
  };
}
