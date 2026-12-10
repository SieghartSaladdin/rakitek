export type ScenePhase = "intro" | "arriving" | "ready" | "next" | "projects" | "story" | "final" | "case" | "busy";

export interface SceneInputHost {
  phase: () => ScenePhase;
  canContinueMoment: () => boolean;
  storyAtEnd: () => boolean;
  storyAtTop: () => boolean;
  exitIntro: () => void;
  continuePortfolio: () => void;
  continueFinal: () => void;
  returnToTestimonials: () => void;
  returnToPortfolioFromStory: () => void;
}

type Gesture = { at: number; distance: number; armed: boolean };

const wheelPixels = (e: WheelEvent) => e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
const targetEl = (e: Event) => (e.target instanceof Element ? e.target : null);
const dialogOpen = () => Boolean(document.querySelector("dialog[open]"));
/** Swipes that start on a horizontal strip (testimonials, team) belong to the strip. */
function inHorizontalStrip(el: Element | null) {
  for (let node = el; node && node !== document.body; node = node.parentElement) {
    const overflow = getComputedStyle(node).overflowX;
    if ((overflow === "auto" || overflow === "scroll") && node.scrollWidth > node.clientWidth) return true;
  }
  return false;
}

/**
 * Deliberate wheel, swipe and keyboard gestures move between scenes (and back). A wheel gesture
 * must travel 45px after a 180ms pause ("armed"), so momentum from the previous scene never skips one.
 */
export function setupSceneInput(c: SceneInputHost) {
  const intro: Gesture = { at: 0, distance: 0, armed: false };
  const moment: Gesture = { at: 0, distance: 0, armed: false };
  const forward: Gesture = { at: 0, distance: 0, armed: false };
  const back = { at: 0, distance: 0 };
  let touchStartY: number | null = null;
  let storyTouchAtEnd = false;
  const vertical = (e: WheelEvent) => Math.abs(e.deltaY) > Math.abs(e.deltaX);

  const wheel = (event: WheelEvent) => {
    const phase = c.phase();
    // The dome pans and a case page scrolls natively, so neither takes scene gestures.
    if (event.ctrlKey || dialogOpen() || phase === "projects" || phase === "case" || phase === "busy") return;
    const now = performance.now();
    if (phase === "final") {
      if (event.deltaY < -25 && vertical(event)) {
        event.preventDefault();
        c.returnToTestimonials();
      }
      return;
    }
    if (phase === "story") {
      if (event.deltaY > 0 && vertical(event)) {
        if (!c.storyAtEnd()) return void Object.assign(forward, { at: now, distance: 0, armed: false });
        event.preventDefault();
        if (now - forward.at > 180) Object.assign(forward, { armed: true, distance: 0 });
        forward.at = now;
        if (forward.armed) forward.distance += wheelPixels(event);
        if (forward.distance > 45) c.continueFinal();
        return;
      }
      if (!c.storyAtTop() || event.deltaY >= 0 || !vertical(event)) return void Object.assign(back, { distance: 0, at: now });
      event.preventDefault();
      if (now - back.at > 180) back.distance = 0;
      back.at = now;
      back.distance -= wheelPixels(event);
      if (back.distance > 45) c.returnToPortfolioFromStory();
      return;
    }
    if (phase === "next" && vertical(event)) {
      event.preventDefault();
      if (!c.canContinueMoment()) return void Object.assign(moment, { at: now, distance: 0, armed: false });
      if (now - moment.at > 180) Object.assign(moment, { distance: 0, armed: true });
      moment.at = now;
      moment.distance = Math.max(0, moment.distance + wheelPixels(event));
      if (moment.armed && moment.distance > 45) c.continuePortfolio();
      return;
    }
    if (!vertical(event)) return;
    event.preventDefault();
    if (phase !== "ready") return void (intro.at = now);
    if (now - intro.at > 180) Object.assign(intro, { distance: 0, armed: true });
    intro.at = now;
    if (!intro.armed) return;
    intro.distance = Math.max(0, intro.distance + wheelPixels(event));
    if (intro.distance > 45) c.exitIntro();
  };

  const touchstart = (event: TouchEvent) => {
    if (inHorizontalStrip(targetEl(event))) return void (touchStartY = null);
    const phase = c.phase();
    storyTouchAtEnd = phase === "story" && c.storyAtEnd();
    const eligible = phase === "ready" || phase === "final" || (phase === "story" && (c.storyAtTop() || storyTouchAtEnd));
    touchStartY = eligible ? event.touches[0].clientY : null;
  };
  const touchend = (event: TouchEvent) => {
    if (touchStartY !== null) {
      const dy = touchStartY - event.changedTouches[0].clientY;
      const phase = c.phase();
      if (phase === "final" && dy < -45) c.returnToTestimonials();
      else if (phase === "story" && storyTouchAtEnd && dy > 45) c.continueFinal();
      else if (phase === "story" && dy < -45 && c.storyAtTop()) c.returnToPortfolioFromStory();
      else if (phase === "ready" && dy > 45) c.exitIntro();
    }
    touchStartY = null;
  };

  const keydown = (event: KeyboardEvent) => {
    const phase = c.phase();
    const target = targetEl(event);
    if (dialogOpen() || phase === "projects" || phase === "case" || phase === "busy") return;
    const onControl = Boolean(target?.closest("button,a,input,textarea"));
    if (phase === "final" && ["ArrowUp", "PageUp"].includes(event.key)) {
      event.preventDefault();
      return c.returnToTestimonials();
    }
    if (phase === "story") {
      if (c.storyAtEnd() && ["ArrowDown", "PageDown", " "].includes(event.key) && !event.repeat && !onControl) {
        event.preventDefault();
        return c.continueFinal();
      }
      if (c.storyAtTop() && ["ArrowUp", "PageUp"].includes(event.key) && !onControl) {
        event.preventDefault();
        c.returnToPortfolioFromStory();
      }
      return;
    }
    if (phase === "next" && ["PageDown", "End", " "].includes(event.key) && !target?.closest("button,a")) {
      event.preventDefault();
      return c.continuePortfolio();
    }
    const controlSpace = event.key === " " && Boolean(target?.closest('button, a, [role="button"]'));
    if (!event.defaultPrevented && !controlSpace && ["ArrowDown", "PageDown", "End", " "].includes(event.key)) {
      event.preventDefault();
      c.exitIntro();
    }
  };

  window.addEventListener("wheel", wheel, { passive: false });
  window.addEventListener("touchstart", touchstart, { passive: true });
  window.addEventListener("touchend", touchend, { passive: true });
  window.addEventListener("keydown", keydown);
  const now = () => performance.now();
  return {
    /** Ignore wheel momentum that started before the stack became ready. */
    resetIntro: () => Object.assign(intro, { at: now(), distance: 0, armed: false }),
    resetForward: () => Object.assign(forward, { at: now(), distance: 0, armed: false }),
    resetMoment: () => {
      Object.assign(moment, { at: now(), distance: 0, armed: false });
      back.distance = 0;
    },
    dispose: () => {
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("touchstart", touchstart);
      window.removeEventListener("touchend", touchend);
      window.removeEventListener("keydown", keydown);
    },
  };
}
