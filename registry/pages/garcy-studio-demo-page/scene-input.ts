import { targetEl, wheelPixels } from "./dom";
import { win } from "./scope";

export type SceneController = {
  phase: () => string;
  storyRoot: HTMLElement;
  videoOpen: () => boolean;
  canContinueMoment: () => boolean;
  storyAtEnd: () => boolean;
  exitIntro: () => void;
  continuePortfolio: () => void;
  continueFinal: () => void;
  returnToTestimonials: () => void;
  returnToPortfolioFromStory: () => void;
  /** Resumes Web Audio once the visitor is past the loader (checked by the host). */
  unlockAudio: () => void;
};

/**
 * Deliberate wheel, swipe and keyboard gestures move between scenes. A gesture must
 * travel 45px after a 180ms pause ("armed"), so momentum from the previous scene never skips one.
 */
export function setupSceneInput(c: SceneController) {
  const intro = { at: 0, distance: 0, armed: false };
  const moment = { at: 0, distance: 0, armed: false };
  const forward = { at: 0, distance: 0, armed: false };
  const back = { at: 0, distance: 0 };
  let touchStartY: number | null = null, storyTouchAtEnd = false;
  const vertical = (e: WheelEvent) => Math.abs(e.deltaY) > Math.abs(e.deltaX);

  win.addEventListener("wheel", (event) => {
    const phase = c.phase();
    if (event.ctrlKey || c.videoOpen() || phase === "projects" || phase === "case") return;
    const now = performance.now();
    if (phase === "final") {
      if (event.deltaY < -25 && vertical(event)) { event.preventDefault(); c.returnToTestimonials(); }
      return;
    }
    if (phase === "story") {
      if (event.deltaY > 0 && vertical(event)) {
        if (!c.storyAtEnd()) { Object.assign(forward, { at: now, distance: 0, armed: false }); return; }
        event.preventDefault();
        if (now - forward.at > 180) { forward.armed = true; forward.distance = 0; }
        forward.at = now;
        if (forward.armed) forward.distance += wheelPixels(event);
        if (forward.distance > 45) c.continueFinal();
        return;
      }
      if (c.storyRoot.scrollTop > 1 || event.deltaY >= 0 || !vertical(event)) { back.distance = 0; back.at = now; return; }
      event.preventDefault();
      if (now - back.at > 180) back.distance = 0;
      back.at = now;
      back.distance -= wheelPixels(event);
      if (back.distance > 45) c.returnToPortfolioFromStory();
      return;
    }
    if (phase === "next" && vertical(event)) {
      event.preventDefault();
      if (!c.canContinueMoment()) { Object.assign(moment, { at: now, distance: 0, armed: false }); return; }
      if (now - moment.at > 180) { moment.distance = 0; moment.armed = true; }
      moment.at = now;
      moment.distance = Math.max(0, moment.distance + wheelPixels(event));
      if (moment.armed && moment.distance > 45) c.continuePortfolio();
      return;
    }
    if (!vertical(event)) return;
    event.preventDefault();
    if (phase !== "ready") { intro.at = now; return; }
    if (now - intro.at > 180) { intro.distance = 0; intro.armed = true; }
    intro.at = now;
    if (!intro.armed) return;
    intro.distance = Math.max(0, intro.distance + wheelPixels(event));
    if (intro.distance > 45) c.exitIntro();
  }, { passive: false });

  win.addEventListener("touchstart", (event) => {
    if (targetEl(event)?.closest(".testimonials,.team-strip")) { touchStartY = null; return; }
    const phase = c.phase();
    storyTouchAtEnd = phase === "story" && c.storyAtEnd();
    const eligible = phase === "ready" || phase === "final" || (phase === "story" && (c.storyRoot.scrollTop <= 1 || storyTouchAtEnd));
    touchStartY = eligible ? event.touches[0].clientY : null;
  }, { passive: true });
  win.addEventListener("touchend", (event) => {
    if (touchStartY !== null) {
      const dy = touchStartY - event.changedTouches[0].clientY, phase = c.phase();
      if (phase === "final" && dy < -45) c.returnToTestimonials();
      else if (phase === "story" && storyTouchAtEnd && dy > 45) c.continueFinal();
      else if (phase === "story" && dy < -45 && c.storyRoot.scrollTop <= 1) c.returnToPortfolioFromStory();
      else if (phase === "ready" && dy > 45) c.exitIntro();
    }
    touchStartY = null;
  }, { passive: true });

  win.addEventListener("keydown", (event) => {
    const phase = c.phase(), target = targetEl(event);
    if (c.videoOpen() || phase === "projects" || phase === "case") return;
    const onControl = !!target?.closest("button,a,input,textarea");
    if (phase === "final" && ["ArrowUp", "PageUp"].includes(event.key)) { event.preventDefault(); c.returnToTestimonials(); return; }
    if (phase === "story") {
      if (c.storyAtEnd() && ["ArrowDown", "PageDown", " "].includes(event.key) && !event.repeat && !onControl) { event.preventDefault(); c.continueFinal(); return; }
      if (c.storyRoot.scrollTop <= 1 && ["ArrowUp", "PageUp"].includes(event.key) && !onControl) { event.preventDefault(); c.returnToPortfolioFromStory(); }
      return;
    }
    if (phase === "next" && ["PageDown", "End", " "].includes(event.key) && !target?.closest("button,a")) { event.preventDefault(); c.continuePortfolio(); return; }
    const controlSpace = event.key === " " && !!target?.closest('button, a, [role="button"]');
    if (!event.defaultPrevented && !controlSpace && ["ArrowDown", "PageDown", "End", " "].includes(event.key)) { event.preventDefault(); c.exitIntro(); }
    c.unlockAudio();
  });
  win.addEventListener("pointerdown", (event) => {
    if (!targetEl(event)?.closest(".sound-button, .sound-setting")) c.unlockAudio();
  });
  /** Ignore wheel momentum that started before the intro became ready. */
  return { resetIntro() { Object.assign(intro, { at: performance.now(), distance: 0, armed: false }); }, resetForward() { Object.assign(forward, { at: performance.now(), distance: 0, armed: false }); }, resetMoment() { Object.assign(moment, { at: performance.now(), distance: 0, armed: false }); back.distance = 0; } };
}
