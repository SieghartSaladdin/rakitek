"use client";

import { useRef } from "react";
import { ICONS } from "./assets";
import { reducedMotion } from "./dom";
import { setupPixelPlay } from "./play-pixels";
import { useEngine } from "./scope";
import { TestimonialCard, type GarcyTestimonial } from "./testimonial-card";
import "./defaults.css";
import "./card.css";
import { DEMO } from "./demo-card";

export type { GarcyTestimonial };

export interface GarcyTestimonialCardProps {
  item?: GarcyTestimonial;
  playLabel?: (person: string) => string;
  /** Pixel hover on the play key of video cards (`setupPixelPlay` from the source). */
  engine?: boolean;
}


/** The source's 331x361 testimonial card: frosted quote card, or muted looping video card with a play chip. */
function GarcyTestimonialCardMarkup({ item = DEMO, playLabel = (person) => `Play ${person}'s testimonial`, engine = true }: GarcyTestimonialCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEngine(ref, (root) => {
    const play = root.querySelector<HTMLElement>(".video-play");
    if (engine && play) setupPixelPlay(play, reducedMotion());
  });
  return (
    <div ref={ref} style={{ display: "contents" }}>
      <TestimonialCard item={item} playIcon={ICONS.play} playLabel={playLabel} />
    </div>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyTestimonialCard(props: GarcyTestimonialCardProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyTestimonialCardMarkup {...props} />
    </div>
  );
}

export default GarcyTestimonialCard;
