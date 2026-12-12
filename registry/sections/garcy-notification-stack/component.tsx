"use client";

import { useId, useRef, type RefObject } from "react";
import { setupArrowReveals, setupButtonPixels } from "./button-effects";
import { MESSAGES, PORTRAIT_SRCS } from "./content";
import { DEMO_MESSAGES, DEMO_PORTRAITS, DEMO_REEL_POSTER } from "./demo-messages";
import { $, reducedMotion, settle } from "./dom";
import { useEngine, win } from "./scope";
import "./defaults.css";
import "./opening.css";

export interface GarcyNotificationStackProps {
  id?: string;
  /** Arrive one by one (the source delivers four). */
  messages?: { sender: string; text: string }[];
  /** Sixteen portraits in four balanced rows; one row is shuffled per replay. */
  portraits?: string[];
  /** Muted looping reel behind the stack, and its poster. */
  videoSrc?: string;
  posterSrc?: string;
  title?: string;
  continueLabel?: string;
  listLabel?: string;
  /** Render inside its own fixed `.stage` frame like the source. Set false inside the stage-shell template or the demo page. */
  stage?: boolean;
  /** Mount the copied engine (`opening.ts`). The demo page sets false and drives it from its own orchestrator. */
  engine?: boolean;
  /** After the cards and the screen have dropped away. Without it the messages arrive again. */
  onContinue?: () => void;
}

function GarcyNotificationStackMarkup({
  id,
  messages = DEMO_MESSAGES,
  portraits = DEMO_PORTRAITS,
  videoSrc,
  posterSrc = DEMO_REEL_POSTER,
  title = "Brands people text each other about.",
  continueLabel = "Continue to our work",
  listLabel = "Messages",
  stage = true,
  engine = true,
  onContinue,
}: GarcyNotificationStackProps) {
  const ref = useRef<HTMLElement>(null);
  const listId = useId();
  const done = useRef(onContinue);
  done.current = onContinue;

  useEngine(ref, (root) => {
    if (!engine) return;
    MESSAGES.splice(0, MESSAGES.length, ...messages);
    PORTRAIT_SRCS.splice(0, PORTRAIT_SRCS.length, ...portraits);
    let cancelled = false, generation = 0;
    import("./opening").then(({ createNotifications }) => {
      if (cancelled) return;
      const reduced = reducedMotion();
      const opening = root.matches(".opening") ? root : $(".opening", root);
      const video = $<HTMLVideoElement>(".reel", opening), videoReveal = $(".video-reveal", opening);
      const openingContinue = $<HTMLButtonElement>(".opening-continue", opening);
      let phase = "loading", pinnedOpen = false;
      const notes = createNotifications({
        reduced, phase: () => phase, clockRunning: () => !document.hidden, onArrive: () => undefined,
        onReady() { phase = "ready"; openingContinue.disabled = false; },
      });
      setupButtonPixels(reduced);
      setupArrowReveals(reduced);
      // Same sequence as the source orchestrator's replay() and exitIntro().
      function replay() {
        generation++;
        openingContinue.disabled = true;
        notes.reset();
        pinnedOpen = false;
        opening.inert = false;
        opening.getAnimations().forEach((a) => a.cancel());
        videoReveal.style.opacity = "1";
        videoReveal.style.background = "var(--rk-void)";
        opening.removeAttribute("aria-hidden");
        phase = "arriving";
        video.currentTime = 0;
        const run = generation;
        let revealed = false;
        const reveal = () => {
          if (run !== generation || revealed) return;
          revealed = true;
          notes.track(videoReveal.animate([{ opacity: 1 }, { opacity: 0 }], { duration: reduced.matches ? 180 : notes.videoFade, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" }));
        };
        if (reduced.matches) reveal();
        else if (typeof video.requestVideoFrameCallback === "function") video.requestVideoFrameCallback(reveal);
        else video.addEventListener("loadeddata", reveal, { once: true });
        window.setTimeout(reveal, 3000);
        if (!document.hidden) video.play().catch(() => {});
        notes.begin(() => run === generation);
      }
      async function exitIntro() {
        if (phase !== "ready") return;
        const run = generation;
        phase = "exiting";
        const drops = notes.drop();
        const screenDrop = notes.track(opening.animate(reduced.matches ? [{ opacity: 1 }, { opacity: 0 }] : [{ transform: "translate3d(0,0,0)" }, { transform: "translate3d(0,105%,0)" }], {
          duration: reduced.matches ? 180 : 1100, delay: reduced.matches ? 0 : 850, easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards",
        }));
        await Promise.all([...drops, settle(screenDrop)]);
        if (generation !== run) return;
        if (done.current) done.current();
        else replay();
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
        if ((stackTouch || matchMedia("(hover: none), (max-width: 520px)").matches) && !pinnedOpen) {
          pinnedOpen = true;
          notes.setExpanded(true);
          return;
        }
        exitIntro();
      });
      stack.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); exitIntro(); }
        if (e.key === "Escape") { pinnedOpen = false; notes.setExpanded(false); }
      });
      openingContinue.addEventListener("click", () => exitIntro());
      win.addEventListener("resize", () => { if (phase !== "exiting") notes.layout(); });
      replay();
    });
    return () => { cancelled = true; generation++; };
  });

  const scene = (
    <section ref={stage ? undefined : ref} id={id} className="opening" aria-label={title} tabIndex={-1} inert>
      <h1 className="sr-only">{title}</h1>
      <button className="opening-continue section-continue" type="button" aria-label={continueLabel} disabled>↓</button>
      <video className="reel" muted loop playsInline preload="none" poster={posterSrc} aria-hidden="true">
        {videoSrc && <source src={videoSrc} type="video/mp4" />}
      </video>
      <div className="reel-shade" aria-hidden="true" />
      <div className="reel-dither" aria-hidden="true" />
      <div className="video-reveal" aria-hidden="true" />
      <div
        className="notifications"
        role="button"
        tabIndex={0}
        aria-label="Notifications arriving"
        aria-expanded="false"
        aria-controls={listId}
        aria-disabled="true"
      >
        <ol id={listId} className="notification-list" aria-label={listLabel} />
      </div>
      <p className="sr-only announcements" role="status" aria-live="polite" aria-atomic="true" />
    </section>
  );
  if (!stage) return scene;
  return (
    <div ref={ref as RefObject<HTMLDivElement>} className="stage" data-phase="arriving">
      {scene}
    </div>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyNotificationStack(props: GarcyNotificationStackProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyNotificationStackMarkup {...props} />
    </div>
  );
}

export default GarcyNotificationStack;
