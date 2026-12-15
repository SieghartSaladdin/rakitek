import { $, reducedMotion, settle } from "./dom";
import { createNotifications } from "./opening";
import { win } from "./scope";

/** Opening part of the source orchestrator (`bootExperience` in app.ts): replay, exitIntro and the stack input. */
export function bootOpening(done: { current?: () => void }) {
  const reduced = reducedMotion();
  const opening = $(".opening"), stage = opening.closest<HTMLElement>(".stage") ?? opening;
  const video = $<HTMLVideoElement>(".reel"), videoReveal = $(".video-reveal");
  const openingContinue = $<HTMLButtonElement>(".opening-continue");
  let phase = "loading", generation = 0, paused = reduced.matches, menuOpen = false, pinnedOpen = false;
  const setPhase = (value: string) => { phase = value; stage.dataset.phase = value; };
  const notes = createNotifications({
    reduced, phase: () => phase, clockRunning: () => !document.hidden && !menuOpen, onArrive: () => undefined,
    onReady() { setPhase("ready"); openingContinue.disabled = false; },
  });

  async function exitIntro() {
    if (phase !== "ready") return;
    const run = generation;
    setPhase("exiting");
    const drops = notes.drop();
    const screenDrop = notes.track(opening.animate(reduced.matches ? [{ opacity: 1 }, { opacity: 0 }] : [{ transform: "translate3d(0,0,0)" }, { transform: "translate3d(0,105%,0)" }], {
      duration: reduced.matches ? 180 : 1100, delay: reduced.matches ? 0 : 850, easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards",
    }));
    await Promise.all([...drops, settle(screenDrop)]);
    if (generation !== run) return;
    if (done.current) done.current(); else replay();
  }

  function replay(fromEntry = false) {
    generation++;
    openingContinue.disabled = true;
    notes.reset();
    pinnedOpen = false;
    opening.inert = false;
    opening.style.visibility = "";
    opening.getAnimations().forEach((a) => a.cancel());
    videoReveal.style.opacity = "1";
    videoReveal.style.background = "var(--rk-void)";
    opening.removeAttribute("aria-hidden");
    setPhase("arriving");
    video.currentTime = 0;
    const run = generation;
    let revealed = false;
    const reveal = () => {
      if (run !== generation || revealed) return;
      revealed = true;
      const fade = notes.track(videoReveal.animate([{ opacity: 1 }, { opacity: 0 }], { duration: reduced.matches ? 180 : notes.videoFade, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" }));
      fade.finished.then(() => { if (run === generation) videoReveal.style.background = "var(--rk-void)"; }).catch(() => {});
    };
    if (paused) reveal();
    else if (typeof video.requestVideoFrameCallback === "function") video.requestVideoFrameCallback(reveal);
    else if (video.readyState >= 2) reveal();
    else video.addEventListener("loadeddata", reveal, { once: true });
    // Keep the poster if the video stalls or fails to load.
    setTimeout(reveal, 3000);
    if (!paused && !document.hidden) video.play().catch(() => {});
    notes.begin(() => run === generation);
  }

  const { stack } = notes;
  stack.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") notes.setExpanded(true); });
  stack.addEventListener("pointerleave", () => { if (!pinnedOpen && document.activeElement !== stack) notes.setExpanded(false); });
  stack.addEventListener("focus", () => { if (stack.matches(":focus-visible")) notes.setExpanded(true); });
  stack.addEventListener("blur", () => { pinnedOpen = false; notes.setExpanded(false); });
  let stackTouch = false;
  stack.addEventListener("pointerdown", (e) => { stackTouch = e.pointerType === "touch"; });
  stack.addEventListener("click", (event) => {
    if (phase !== "ready" || !(event.target as Element).closest(".notification")) return;
    const touch = stackTouch || matchMedia("(hover: none), (max-width: 520px)").matches;
    if (touch && !pinnedOpen) {
      pinnedOpen = true;
      notes.setExpanded(true);
      stack.setAttribute("aria-label", "Messages expanded. Tap a message to continue to the next section.");
      return;
    }
    exitIntro();
  });
  stack.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); exitIntro(); }
    if (e.key === "Escape") { pinnedOpen = false; notes.setExpanded(false); }
  });
  win.addEventListener("resize", () => { if (phase !== "exiting" && phase !== "next") notes.layout(); });
  openingContinue.addEventListener("click", () => exitIntro());
  replay();
  return () => { generation++; };
}
