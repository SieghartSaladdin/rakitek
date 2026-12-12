"use client";

import { Fragment, useRef, type ReactNode, type RefObject } from "react";
import { ICONS } from "./assets";
import { CLIENT_LOGOS, LOGO_SRC, VIDEO_FULL, VIDEO_PORTRAIT } from "./content";
import { DEMO_LOGOS, DEMO_PARAGRAPHS, DEMO_TESTIMONIALS } from "./demo-story";
import { $, reducedMotion } from "./dom";
import { scope, useEngine } from "./scope";
import { TestimonialCard, type GarcyTestimonial } from "./testimonial-card";
import "./defaults.css";
import "./story.css";

export type { GarcyTestimonial };

export interface GarcyApproachStoryProps {
  id?: string;
  /** Approach copy, one string per paragraph: `*word*` is set in the italic accent, `\n` breaks the line. */
  paragraphs?: string[];
  /** Title around the word that unfolds into the middle line. */
  title?: { first: string; before: string; insert: string; after: string; last: string };
  /** Fifteen in the source: the first eleven sit on the wall, the rest rotate in through a pixel swap. */
  logos?: { name: string; src: string }[];
  testimonials?: GarcyTestimonial[];
  ariaLabel?: string;
  logosLabel?: string;
  testimonialsLabel?: string;
  continueLabel?: string;
  playLabel?: (person: string) => string;
  closeLabel?: string;
  /** Render inside its own fixed `.stage` frame like the source. Set false inside the stage-shell template or the demo page. */
  stage?: boolean;
  /** Mount the copied engine (`story.ts`). The demo page sets false and drives it from its own orchestrator. */
  engine?: boolean;
  /** After copy, logos and cards have flown away. Without it the story starts over. */
  onContinue?: () => void;
}

function rich(text: string): ReactNode {
  return text.split("\n").map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {line.split(/\*([^*]+)\*/).map((part, j) => (j % 2 ? <em key={j}>{part}</em> : part))}
    </Fragment>
  ));
}

function GarcyApproachStoryMarkup({
  id,
  paragraphs = DEMO_PARAGRAPHS,
  title = { first: "For those", before: "who", insert: "don’t", after: "want", last: "to play it safe." },
  logos = DEMO_LOGOS,
  testimonials = DEMO_TESTIMONIALS,
  ariaLabel = "Our approach and client stories",
  logosLabel = "Selected clients",
  testimonialsLabel = "Client testimonials. Drag or use left and right arrows.",
  continueLabel = "Continue to final screen",
  playLabel = (person) => `Play ${person}'s testimonial`,
  closeLabel = "Close",
  stage = true,
  engine = true,
  onContinue,
}: GarcyApproachStoryProps) {
  const ref = useRef<HTMLElement>(null);
  const done = useRef(onContinue);
  done.current = onContinue;

  useEngine(ref, (root) => {
    if (!engine) return;
    // The video dialog sits next to the story, so the engine looks for it one level up.
    if (!root.matches(".stage")) scope.root = root.parentElement ?? root;
    CLIENT_LOGOS.splice(0, CLIENT_LOGOS.length, ...logos.map((l) => l.name));
    logos.forEach((l) => { LOGO_SRC[l.name] = l.src; });
    testimonials.forEach((t) => {
      if (t.kind === "video" && t.full) VIDEO_FULL[t.id] = t.full;
      if (t.kind === "video" && t.loop) VIDEO_PORTRAIT[t.id] = { poster: t.poster, loop: t.loop };
    });
    let cancelled = false, reset = () => {};
    import("./story").then(({ createStory }) => {
      if (cancelled) return;
      const reduced = reducedMotion();
      const story = createStory(reduced, () => undefined);
      reset = story.reset;
      // Same hand-off as the source orchestrator's continueFinal().
      $(".story-continue").addEventListener("click", async () => {
        await story.leave();
        if (done.current) done.current();
        else { story.reset(); story.start(); }
      });
      story.start();
    });
    return () => { cancelled = true; reset(); };
  });

  const scene = (
    <section ref={stage ? undefined : ref} id={id} className="story" aria-label={ariaLabel} tabIndex={0} aria-hidden="true" inert>
      <div className="story-runway">
        <div className="story-viewport">
          <div className="story-copy">
            {paragraphs.map((text, i) => (
              <p key={i}>{rich(text)}</p>
            ))}
          </div>
          <h2 className="story-title" aria-label={`${title.first} ${title.before} ${title.insert} ${title.after} ${title.last}`}>
            <span aria-hidden="true">{title.first}</span>
            <span className="story-middle" aria-hidden="true">
              <span>{title.before}</span>
              <em className="story-insert">{title.insert}</em>
              <span className="story-want">{title.after}</span>
            </span>
            <span aria-hidden="true">{title.last}</span>
          </h2>
          <div className="logo-wall" role="group" aria-label={logosLabel} />
          <button className="story-continue section-continue" type="button" aria-label={continueLabel}>↓</button>
          <div className="testimonials" tabIndex={0} role="region" aria-label={testimonialsLabel}>
            <div className="testimonial-track">
              {testimonials.map((item) => (
                <TestimonialCard key={`${item.kind}-${item.id}`} item={item} playIcon={ICONS.play} playLabel={playLabel} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
  // Outside the story, like the source: the story engine plays every <video> inside it.
  const dialog = (
    <dialog className="video-dialog" aria-label="Client testimonial video">
      <button className="video-close" type="button" aria-label="Close video">
        <span aria-hidden="true">×</span> <span>{closeLabel}</span>
      </button>
      <video className="testimonial-player" controls playsInline preload="none" aria-label="Client testimonial" />
    </dialog>
  );
  if (!stage) return <>{scene}{dialog}</>;
  return (
    <div ref={ref as RefObject<HTMLDivElement>} className="stage" data-phase="story">
      {scene}
      {dialog}
    </div>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyApproachStory(props: GarcyApproachStoryProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyApproachStoryMarkup {...props} />
    </div>
  );
}

export default GarcyApproachStory;
