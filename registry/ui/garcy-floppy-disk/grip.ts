/** Drag-to-rotate of the floppy in the source studio menu (`setupStudioMenu` in studio-menu.ts). */
export function setupGrip(floppy: HTMLElement, grip: HTMLElement) {
  let drag: { id: number; x: number; y: number; rx: number; ry: number } | null = null, rx = 0, ry = 0;
  grip.addEventListener("pointerdown", (e) => { if (e.button !== 0) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, rx, ry }; grip.setPointerCapture(e.pointerId); floppy.classList.add("is-dragging"); });
  grip.addEventListener("pointermove", (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    rx = Math.max(-65, Math.min(65, drag.rx - (e.clientY - drag.y) * 0.3));
    ry = drag.ry + (e.clientX - drag.x) * 0.4;
    grip.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  const release = () => { drag = null; floppy.classList.remove("is-dragging"); };
  grip.addEventListener("pointerup", release);
  grip.addEventListener("pointercancel", release);
}
