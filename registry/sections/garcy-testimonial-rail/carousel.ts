const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Drag-to-scroll with inertia, arrow-key paging, and a gentle parallax on video cards. */
export function dragCarousel(slider: HTMLElement) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let dragging = false, startX = 0, startScroll = 0, lastX = 0, velocity = 0, distance = 0, inertia = 0;
  const max = () => slider.scrollWidth - slider.clientWidth;
  const down = (e: PointerEvent) => {
    if (e.pointerType === "touch" || e.button !== 0) return;
    dragging = true;
    startX = lastX = e.clientX;
    startScroll = slider.scrollLeft;
    distance = velocity = 0;
    cancelAnimationFrame(inertia);
  };
  const move = (e: PointerEvent) => {
    if (!dragging) return;
    distance = Math.max(distance, Math.abs(e.clientX - startX));
    if (distance > 6) {
      slider.setPointerCapture(e.pointerId);
      slider.dataset.dragging = "true";
      slider.scrollLeft = startScroll - (e.clientX - startX);
      velocity = lastX - e.clientX;
    }
    lastX = e.clientX;
  };
  const release = () => {
    if (!dragging) return;
    dragging = false;
    delete slider.dataset.dragging;
    let previous = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(32, now - previous) / 16.67;
      previous = now;
      slider.scrollLeft = clamp(slider.scrollLeft + velocity * dt, 0, max());
      velocity *= Math.pow(0.92, dt);
      if (Math.abs(velocity) > 0.2 && !reduced) inertia = requestAnimationFrame(tick);
    };
    inertia = requestAnimationFrame(tick);
  };
  const click = (e: MouseEvent) => {
    if (distance > 6 && e.detail !== 0) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  };
  const scroll = () => {
    const center = slider.getBoundingClientRect().left + slider.clientWidth / 2;
    slider.querySelectorAll<HTMLVideoElement>("video").forEach((v) => {
      const r = (v.parentElement as HTMLElement).getBoundingClientRect();
      v.style.transform = `translateX(${clamp((center - r.left - r.width / 2) * 0.07, -22, 22)}px) scale(1.15)`;
    });
  };
  const key = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    slider.scrollBy({ left: (e.key === "ArrowLeft" ? -1 : 1) * 336, behavior: reduced ? "instant" : "smooth" });
  };
  slider.addEventListener("pointerdown", down);
  slider.addEventListener("pointermove", move);
  slider.addEventListener("pointerup", release);
  slider.addEventListener("pointercancel", release);
  slider.addEventListener("lostpointercapture", release);
  slider.addEventListener("click", click, { capture: true });
  slider.addEventListener("scroll", scroll, { passive: true });
  slider.addEventListener("keydown", key);
  return () => {
    cancelAnimationFrame(inertia);
    slider.removeEventListener("pointerdown", down);
    slider.removeEventListener("pointermove", move);
    slider.removeEventListener("pointerup", release);
    slider.removeEventListener("pointercancel", release);
    slider.removeEventListener("lostpointercapture", release);
    slider.removeEventListener("click", click, { capture: true });
    slider.removeEventListener("scroll", scroll);
    slider.removeEventListener("keydown", key);
  };
}
