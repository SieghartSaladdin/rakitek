import { $, clamp, targetEl, type Motion } from "./dom";
import { testimonialVideo } from "./testimonial-videos";
import { scope } from "./scope";

/** Drag + inertia horizontal carousel with parallax on its video cards. */
export function setupCarousel(slider: HTMLElement, videos: HTMLVideoElement[], reduced: Motion, isPaused: () => boolean, onScroll: () => void) {
  let dragging = false, startX = 0, startScroll = 0, lastX = 0, velocity = 0, dragDistance = 0, inertia = 0;
  const maxScroll = () => slider.scrollWidth - slider.clientWidth;
  slider.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch") { dragDistance = 0; return; }
    if (event.button !== 0) return;
    dragging = true; startX = lastX = event.clientX; startScroll = slider.scrollLeft; dragDistance = 0; velocity = 0;
    cancelAnimationFrame(inertia);
  });
  slider.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    dragDistance = Math.max(dragDistance, Math.abs(event.clientX - startX));
    if (dragDistance > 6) {
      slider.setPointerCapture(event.pointerId);
      slider.classList.add("dragging");
      slider.scrollLeft = startScroll - (event.clientX - startX);
      velocity = lastX - event.clientX;
    }
    lastX = event.clientX;
  });
  function release() {
    if (!dragging) return;
    dragging = false;
    slider.classList.remove("dragging");
    let previous = performance.now();
    function tick(now: number) {
      const dt = Math.min(32, now - previous) / 16.67;
      previous = now;
      slider.scrollLeft = clamp(slider.scrollLeft + velocity * dt, 0, maxScroll());
      velocity *= Math.pow(0.92, dt);
      if (Math.abs(velocity) > 0.2 && !isPaused()) inertia = requestAnimationFrame(tick);
    }
    inertia = requestAnimationFrame(tick);
  }
  slider.addEventListener("pointerup", release);
  slider.addEventListener("pointercancel", release);
  slider.addEventListener("lostpointercapture", release);
  slider.addEventListener("click", (e) => { if (dragDistance > 6 && e.detail !== 0) { e.preventDefault(); e.stopImmediatePropagation(); } }, { capture: true });
  slider.addEventListener("scroll", () => {
    const center = slider.getBoundingClientRect().left + slider.clientWidth / 2;
    videos.forEach((v) => {
      const r = (v.parentElement as HTMLElement).getBoundingClientRect();
      v.style.transform = `translateX(${clamp((center - r.left - r.width / 2) * 0.07, -22, 22)}px) scale(1.15)`;
    });
    onScroll();
  }, { passive: true });
  slider.addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    slider.scrollBy({ left: (e.key === "ArrowLeft" ? -1 : 1) * 336, behavior: reduced.matches ? "instant" : "smooth" });
  });
  return { stop: () => cancelAnimationFrame(inertia) };
}

/** Testimonial dialog: pauses music/podcast while a client video plays, restores afterwards. */
export function setupTestimonialDialog(root: ParentNode, onChange: () => void) {
  const dialog = $<HTMLDialogElement>(".video-dialog");
  const frame = $<HTMLVideoElement>(".testimonial-player", dialog);
  const music = scope.root.querySelector<HTMLAudioElement>(".music-track");
  const podcast = scope.root.querySelector<HTMLAudioElement>(".podcast-track");
  let restoreMusic = false, restorePodcast = false, trigger: HTMLElement | undefined;
  root.querySelectorAll<HTMLElement>("[data-testimonial]").forEach((button) => button.addEventListener("click", () => {
    trigger = button;
    restoreMusic = !!music && !music.paused;
    restorePodcast = !!podcast && !podcast.paused;
    music?.pause();
    podcast?.pause();
    frame.title = `${button.dataset.person} — testimonial`;
    frame.src = testimonialVideo(button.dataset.testimonial ?? "");
    dialog.showModal();
    frame.play().catch(() => {});
    onChange();
  }));
  $(".video-close", dialog).addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (targetEl(e) === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {
    frame.pause();
    frame.removeAttribute("src");
    frame.load();
    if (restoreMusic) music?.play().catch(() => {});
    if (restorePodcast) podcast?.play().catch(() => {});
    restoreMusic = restorePodcast = false;
    onChange();
    trigger?.focus({ preventScroll: true });
  });
  return dialog;
}
