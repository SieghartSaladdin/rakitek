"use client";

import { useRef } from "react";
import { CLIENT_LOGOS, LOGO_SRC, VIDEO_FULL, VIDEO_PORTRAIT } from "./content";
import { DEMO_LOGOS, DEMO_PARAGRAPHS, DEMO_TESTIMONIALS } from "./demo-story";
import { $, reducedMotion } from "./dom";
import { StoryScene } from "./StoryScene";
import { TestimonialCard, type TestimonialRef } from "./TestimonialCard";
import { useEngine } from "./scope";
import { VideoDialog } from "./VideoDialog";
import "./defaults.css";
import "./story.css";

/** The copied source markup, for a host that runs its own orchestrator (the demo page). */
export { StoryScene, TestimonialCard, VideoDialog };
export type GarcyTestimonial = TestimonialRef;

export interface GarcyApproachStoryProps {
  id?: string;
  /** Approach copy, one string per paragraph. The first and last hold two lines split by `\n`; `*word*` in the first line is set in the italic accent. */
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
  closeLabel?: string;
  /** Render the testimonial player dialog next to the story. A host that renders its own (the demo page) sets false. */
  dialog?: boolean;
  /** Render inside its own fixed `.stage` frame like the source. Set false inside the stage-shell template. */
  stage?: boolean;
  /** Mount the copied engine (`story.ts`). */
  engine?: boolean;
  /** After copy, logos and cards have flown away. Without it the story starts over. */
  onContinue?: () => void;
}

export function GarcyApproachStory({
  id,
  paragraphs = DEMO_PARAGRAPHS,
  title = { first: "For those", before: "who", insert: "don’t", after: "want", last: "to play it safe." },
  logos = DEMO_LOGOS,
  testimonials = DEMO_TESTIMONIALS,
  ariaLabel = "Our approach and client stories",
  logosLabel = "Selected clients",
  testimonialsLabel = "Client testimonials. Drag or use left and right arrows.",
  continueLabel = "Continue to final screen",
  closeLabel = "Close",
  dialog = true,
  stage = true,
  engine = true,
  onContinue,
}: GarcyApproachStoryProps) {
  const ref = useRef<HTMLDivElement>(null);
  const done = useRef(onContinue);
  done.current = onContinue;
  useEngine(ref, () => {
    if (!engine) return;
    CLIENT_LOGOS.splice(0, CLIENT_LOGOS.length, ...logos.map((l) => l.name));
    logos.forEach((l) => { LOGO_SRC[l.name] = l.src; });
    for (const t of testimonials) if (t.kind === "video" && t.full) VIDEO_FULL[t.id] = t.full;
    for (const t of testimonials) if (t.kind === "video" && t.loop) VIDEO_PORTRAIT[t.id] = { poster: t.poster, loop: t.loop };
    let cancelled = false, reset = () => {};
    import("./story").then(({ createStory }) => {
      if (cancelled) return;
      const story = createStory(reducedMotion(), () => undefined);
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
  }, stage ? "self" : "parent");
  const [first = "", ...middle] = paragraphs, [introA = "", introB = ""] = first.split("\n"), [outroA = "", outroB = ""] = (middle.pop() ?? "").split("\n");
  const [introPlain, introAccent = ""] = introA.split(/\*([^*]+)\*/);
  const labels = { ...title, title: ariaLabel, introA: introPlain.trim(), introAccent, introB, outroA, outroB, heading: `${title.first} ${title.before} ${title.insert} ${title.after} ${title.last}`, logos: logosLabel, continueLabel, testimonials: testimonialsLabel };
  // The dialog sits outside the story, like the source: the story engine plays every <video> inside it.
  const scene = (
    <>
      <StoryScene ref={stage ? undefined : ref} id={id} STORY_COPY={middle} TESTIMONIAL_ORDER={{ home: testimonials }} labels={labels} />
      {dialog && <VideoDialog labels={{ dialog: "Client testimonial video", close: closeLabel, closeAria: "Close video", player: "Client testimonial" }} />}
    </>
  );
  return stage ? <div ref={ref} className="stage" data-phase="story" data-rk-garcy="">{scene}</div> : scene;
}

export default GarcyApproachStory;
