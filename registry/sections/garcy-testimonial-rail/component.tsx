"use client";

import { useRef } from "react";
import { VIDEO_FULL, VIDEO_PORTRAIT } from "./content";
import { DEMO_TESTIMONIALS } from "./demo-story";
import { $, $$, reducedMotion } from "./dom";
import { setupPixelPlay } from "./play-pixels";
import { useEngine } from "./scope";
import { setupCarousel, setupTestimonialDialog } from "./story-carousel";
import type { TestimonialRef } from "./TestimonialCard";
import { TestimonialRail } from "./TestimonialRail";
import { setupTestimonialLoops } from "./testimonial-videos";
import { VideoDialog } from "./VideoDialog";
import "./defaults.css";
import "./rail.css";

export type GarcyTestimonial = TestimonialRef;

export interface GarcyTestimonialRailProps {
  id?: string;
  testimonials?: GarcyTestimonial[];
  ariaLabel?: string;
  closeLabel?: string;
  /** Render inside its own fixed `.stage` frame like the source. Set false inside the stage-shell template. */
  stage?: boolean;
  /** Drag, inertia, arrow paging, video parallax and the player dialog (`story-carousel.ts` from the source). */
  engine?: boolean;
}

/** The source's testimonial carousel from the approach scene, at the foot of its stage. */
export function GarcyTestimonialRail({
  id,
  testimonials = DEMO_TESTIMONIALS,
  ariaLabel = "Client testimonials. Drag or use left and right arrows.",
  closeLabel = "Close",
  stage = true,
  engine = true,
}: GarcyTestimonialRailProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEngine(ref, () => {
    if (!engine) return;
    for (const t of testimonials) if (t.kind === "video" && t.full) VIDEO_FULL[t.id] = t.full;
    for (const t of testimonials) if (t.kind === "video" && t.loop) VIDEO_PORTRAIT[t.id] = { poster: t.poster, loop: t.loop };
    const reduced = reducedMotion();
    const slider = $(".testimonials"), videos = $$<HTMLVideoElement>("video", slider);
    setupTestimonialLoops();
    // The approach scene shows the rail once its runway reaches the cards; on its own it shows at once.
    slider.style.opacity = "1";
    const media = () => videos.forEach((v) => { if (!reduced.matches && !document.hidden) v.play().catch(() => {}); });
    const carousel = setupCarousel(slider, videos, reduced, () => false, media);
    $$(".video-play", slider).forEach((button) => setupPixelPlay(button, reduced));
    setupTestimonialDialog(slider, media);
    media();
    return () => carousel.stop();
  });
  const scene = (
    <>
      <TestimonialRail id={id} TESTIMONIAL_ORDER={{ home: testimonials }} labels={{ testimonials: ariaLabel }} />
      <VideoDialog labels={{ dialog: "Client testimonial video", close: closeLabel, closeAria: "Close video", player: "Client testimonial" }} />
    </>
  );
  return (
    <div ref={ref} data-garcy="" style={{ display: "contents" }}>
      {stage ? <div className="stage" data-phase="story">{scene}</div> : scene}
    </div>
  );
}

export default GarcyTestimonialRail;
