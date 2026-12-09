/**
 * Cursor light shared by every scene: pointer moves set `--light-x/--light-y` on the stage
 * (inherited by any light layer inside it) at most once per frame, and `data-light` while the mouse is over it.
 */
export function trackSpotlight(stage: HTMLElement) {
  const fine = matchMedia("(hover:hover) and (pointer:fine)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let scheduled = false;
  let frame = 0;
  let x = 0;
  let y = 0;
  const move = (event: PointerEvent) => {
    if (!fine.matches || reduced.matches || event.pointerType !== "mouse") return;
    const box = stage.getBoundingClientRect();
    x = event.clientX - box.left;
    y = event.clientY - box.top;
    if (scheduled) return;
    scheduled = true;
    frame = requestAnimationFrame(() => {
      stage.style.setProperty("--light-x", `${x}px`);
      stage.style.setProperty("--light-y", `${y}px`);
      if (stage.dataset.light !== "true") stage.dataset.light = "true";
      scheduled = false;
    });
  };
  const leave = () => {
    stage.dataset.light = "false";
  };
  stage.addEventListener("pointermove", move, { passive: true });
  stage.addEventListener("pointerleave", leave);
  return () => {
    cancelAnimationFrame(frame);
    stage.removeEventListener("pointermove", move);
    stage.removeEventListener("pointerleave", leave);
  };
}
