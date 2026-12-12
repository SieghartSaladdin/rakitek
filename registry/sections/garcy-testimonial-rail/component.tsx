"use client";

import { useRef, type RefObject } from "react";
import { ICONS } from "./assets";
import { VIDEO_FULL, VIDEO_PORTRAIT } from "./content";
import { DEMO_TESTIMONIALS } from "./demo-story";
import { $, $$, reducedMotion } from "./dom";
import { setupPixelPlay } from "./play-pixels";
import { scope, useEngine } from "./scope";
import { setupCarousel, setupTestimonialDialog } from "./story-carousel";
import { TestimonialCard, type GarcyTestimonial } from "./testimonial-card";
import { setupTestimonialLoops } from "./testimonial-videos";
import "./defaults.css";
import "./rail.css";

export type { GarcyTestimonial };

export interface GarcyTestimonialRailProps {
  id?: string;
  testimonials?: GarcyTestimonial[];
  ariaLabel?: string;
  playLabel?: (person: string) => string;
  closeLabel?: string;
  /** Render inside its own fixed `.stage` frame like the source. Set false inside the stage-shell template. */
  stage?: boolean;
  /** Drag, inertia, arrow paging, video parallax and the player dialog (`story-carousel.ts` from the source). */
  engine?: boolean;
}

/** The source's testimonial carousel from the approach scene, at the foot of its stage. */
function GarcyTestimonialRailMarkup({
  id,
  testimonials = DEMO_TESTIMONIALS,
  ariaLabel = "Client testimonials. Drag or use left and right arrows.",
  playLabel = (person) => `Play ${person}'s testimonial`,
  closeLabel = "Close",
  stage = true,
  engine = true,
}: GarcyTestimonialRailProps) {
  const ref = useRef<HTMLElement>(null);
  useEngine(ref, (root) => {
    if (!engine) return;
    if (!root.matches(".stage")) scope.root = root.parentElement ?? root;
    testimonials.forEach((t) => {
      if (t.kind === "video" && t.full) VIDEO_FULL[t.id] = t.full;
      if (t.kind === "video" && t.loop) VIDEO_PORTRAIT[t.id] = { poster: t.poster, loop: t.loop };
    });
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

  const rail = (
    <div ref={stage ? undefined : (ref as RefObject<HTMLDivElement>)} id={id} className="testimonials" tabIndex={0} role="region" aria-label={ariaLabel}>
      <div className="testimonial-track">
        {testimonials.map((item) => (
          <TestimonialCard key={`${item.kind}-${item.id}`} item={item} playIcon={ICONS.play} playLabel={playLabel} />
        ))}
      </div>
    </div>
  );
  const dialog = (
    <dialog className="video-dialog" aria-label="Client testimonial video">
      <button className="video-close" type="button" aria-label="Close video">
        <span aria-hidden="true">×</span> <span>{closeLabel}</span>
      </button>
      <video className="testimonial-player" controls playsInline preload="none" aria-label="Client testimonial" />
    </dialog>
  );
  if (!stage) return <>{rail}{dialog}</>;
  return (
    <div ref={ref as RefObject<HTMLDivElement>} className="stage" data-phase="story">
      {rail}
      {dialog}
    </div>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyTestimonialRail(props: GarcyTestimonialRailProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyTestimonialRailMarkup {...props} />
    </div>
  );
}

export default GarcyTestimonialRail;
