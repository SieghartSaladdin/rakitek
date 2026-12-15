"use client";

import { useRef } from "react";
import { reducedMotion } from "./dom";
import { setupPixelPlay } from "./play-pixels";
import { PlayChip } from "./PlayChip";
import { QuoteSignature } from "./QuoteSignature";
import { useEngine } from "./scope";
import "./defaults.css";
import "./chip.css";

export interface GarcyPersonChipProps {
  /** Card id the play key opens (the source's `data-testimonial`). */
  id?: string;
  name: string;
  role: string;
  company: string;
  /** Portrait for a quote signature; without it the chip is a play key for a video testimonial. */
  avatarSrc?: string;
  /** Video chips only. */
  onPlay?: () => void;
  /** Pixel hover on the play key (`setupPixelPlay` from the source). */
  engine?: boolean;
}

/** Black attribution pill signing a testimonial (copied from TestimonialCard): portrait or white play key, then name, role and company. Sits at the bottom-left of a positioned card. */
export function GarcyPersonChip({ id = "", name, role, company, avatarSrc, onPlay, engine = true }: GarcyPersonChipProps) {
  const ref = useRef<HTMLButtonElement>(null);
  useEngine(ref, (button) => {
    if (engine) setupPixelPlay(button, reducedMotion());
  });
  if (avatarSrc) return <QuoteSignature t={{ avatar: avatarSrc, person: name, role, company }} />;
  return <PlayChip ref={ref} onClick={onPlay} v={{ id, person: name, role, company }} />;
}

export default GarcyPersonChip;
