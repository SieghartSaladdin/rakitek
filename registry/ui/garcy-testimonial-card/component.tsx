"use client";

import { useRef } from "react";
import { ICONS } from "./assets";
import { reducedMotion } from "./dom";
import { setupPixelPlay } from "./play-pixels";
import { useEngine } from "./scope";
import { TestimonialCard, type GarcyTestimonial } from "./testimonial-card";
import "./defaults.css";
import "./card.css";

export type { GarcyTestimonial };

export interface GarcyTestimonialCardProps {
  item?: GarcyTestimonial;
  playLabel?: (person: string) => string;
  /** Pixel hover on the play key of video cards (`setupPixelPlay` from the source). */
  engine?: boolean;
}

const DEMO: GarcyTestimonial = {
  kind: "text",
  id: "ana",
  headline: "From where we started to where we are now, the difference is night and day.",
  quote: "They took a rough mock-up and an idea and turned it into something better than we had imagined.",
  person: "Ana Kovac",
  role: "Head of Marketing",
  company: "Northwind",
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&q=80&auto=format&fit=crop",
  tags: ["Branding", "Website design", "Strategy"],
};

/** The source's 331x361 testimonial card: frosted quote card, or muted looping video card with a play chip. */
export function GarcyTestimonialCard({ item = DEMO, playLabel = (person) => `Play ${person}'s testimonial`, engine = true }: GarcyTestimonialCardProps) {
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

export default GarcyTestimonialCard;
