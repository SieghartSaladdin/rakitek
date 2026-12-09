import { pixelCard } from "@registry/ui/garcy-project-tile/component";

/**
 * Team cards slide in from the right edge one after another (1400ms each, 220ms apart, capped
 * after the fifth) while each resolves from a coarse mosaic. Images get 1.2s to decode first.
 */
export function revealCards(cards: HTMLElement[], reduced: boolean) {
  const pixels = cards.map(pixelCard);
  let frame = 0;
  let deadline = 0;
  let stopped = false;
  Promise.race([Promise.allSettled(pixels.map((p) => p.prepare())), new Promise((r) => (deadline = window.setTimeout(r, 1200)))]).then(() => {
    window.clearTimeout(deadline);
    if (stopped) return;
    const time = performance.now();
    const tick = (now: number) => {
      if (stopped) return;
      let done = true;
      cards.forEach((card, i) => {
        const p = reduced ? 1 : Math.max(0, Math.min(1, (now - time - Math.min(i, 4) * 220) / 1400));
        if (p < 1) done = false;
        card.style.opacity = String(Math.min(1, p * 5));
        card.style.transform = `translateX(${(1 - p) ** 3 * innerWidth}px)`;
        pixels[i].set(p);
      });
      if (!done) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  });
  return () => {
    stopped = true;
    window.clearTimeout(deadline);
    cancelAnimationFrame(frame);
    pixels.forEach((p) => p.dispose());
  };
}

/** Mouse drag-to-scroll for the strip (touch keeps native scrolling); arrow keys page 290px. */
export function draggableStrip(strip: HTMLElement) {
  let pointer: number | null = null;
  let start = 0;
  let left = 0;
  let moved = 0;
  const down = (e: PointerEvent) => {
    if (e.pointerType === "touch") return void (moved = 0);
    if (e.button !== 0) return;
    pointer = e.pointerId;
    start = e.clientX;
    left = strip.scrollLeft;
    moved = 0;
  };
  const move = (e: PointerEvent) => {
    if (e.pointerId !== pointer) return;
    moved = Math.abs(e.clientX - start);
    if (moved > 6) {
      strip.setPointerCapture(pointer);
      strip.scrollLeft = left + start - e.clientX;
    }
  };
  const release = () => (pointer = null);
  const click = (e: MouseEvent) => {
    if (moved > 6) {
      e.preventDefault();
      e.stopPropagation();
    }
  };
  const key = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    strip.scrollBy({ left: e.key === "ArrowLeft" ? -290 : 290, behavior: "smooth" });
  };
  strip.addEventListener("pointerdown", down);
  strip.addEventListener("pointermove", move);
  strip.addEventListener("pointerup", release);
  strip.addEventListener("pointercancel", release);
  strip.addEventListener("lostpointercapture", release);
  strip.addEventListener("click", click, { capture: true });
  strip.addEventListener("keydown", key);
  return () => {
    strip.removeEventListener("pointerdown", down);
    strip.removeEventListener("pointermove", move);
    strip.removeEventListener("pointerup", release);
    strip.removeEventListener("pointercancel", release);
    strip.removeEventListener("lostpointercapture", release);
    strip.removeEventListener("click", click, { capture: true });
    strip.removeEventListener("keydown", key);
  };
}
