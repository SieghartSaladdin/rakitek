import { reducedMotion } from "./dom";
import { win } from "./scope";

/** Soft cursor spotlight shared by the loader and the dark scenes. */
export function setupSpotlight(stage: HTMLElement) {
  const fine = matchMedia("(hover:hover) and (pointer:fine)");
  const reduced = reducedMotion();
  const lights = [...stage.querySelectorAll<HTMLElement>(".spotlight,.entry-spotlight")];
  let left = stage.offsetLeft, top = stage.offsetTop;
  win.addEventListener("resize", () => { left = stage.offsetLeft; top = stage.offsetTop; });
  let scheduled = false, x = 0, y = 0;
  stage.addEventListener("pointermove", (event) => {
    if (!fine.matches || reduced.matches || event.pointerType !== "mouse") return;
    x = event.clientX - left;
    y = event.clientY - top;
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      lights.forEach((light) => {
        light.style.setProperty("--light-x", `${x}px`);
        light.style.setProperty("--light-y", `${y}px`);
      });
      if (stage.dataset.light !== "true") stage.dataset.light = "true";
      scheduled = false;
    });
  }, { passive: true });
  stage.addEventListener("pointerleave", () => { stage.dataset.light = "false"; });
}
