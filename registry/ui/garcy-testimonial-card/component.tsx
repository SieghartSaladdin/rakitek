"use client";

import { useRef } from "react";
import { DEMO } from "./demo-card";
import { reducedMotion } from "./dom";
import { setupPixelPlay } from "./play-pixels";
import { useEngine } from "./scope";
import { TestimonialCard, type TestimonialRef } from "./TestimonialCard";
import "./defaults.css";
import "./card.css";

export type GarcyTestimonial = TestimonialRef;

export interface GarcyTestimonialCardProps {
  item?: GarcyTestimonial;
  /** Pixel hover on the play key of video cards (`setupPixelPlay` from the source). */
  engine?: boolean;
}

/** The source's 331x361 testimonial card (copied TestimonialCard): frosted quote card, or muted looping video card with a play chip. */
export function GarcyTestimonialCard({ item = DEMO, engine = true }: GarcyTestimonialCardProps) {
  const ref = useRef<HTMLElement>(null);
  useEngine(ref, (root) => {
    const play = root.querySelector<HTMLElement>(".video-play");
    if (engine && play) setupPixelPlay(play, reducedMotion());
  });
  return <TestimonialCard ref={ref} item={item} />;
}

export default GarcyTestimonialCard;
