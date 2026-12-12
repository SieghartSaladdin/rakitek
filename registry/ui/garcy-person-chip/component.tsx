"use client";

import { useRef } from "react";
import { ICONS } from "./assets";
import { reducedMotion } from "./dom";
import { setupPixelPlay } from "./play-pixels";
import { useEngine } from "./scope";
import "./defaults.css";
import "./chip.css";

export interface GarcyPersonChipProps {
  name: string;
  role: string;
  company: string;
  /** Portrait for a quote signature; without it the chip is a play key for a video testimonial. */
  avatarSrc?: string;
  /** Video chips only. */
  onPlay?: () => void;
  playLabel?: string;
  /** Pixel hover on the play key (`setupPixelPlay` from the source). */
  engine?: boolean;
}

/** Black attribution pill signing a testimonial: portrait or white play key, then name, role and company. Sits at the bottom-left of a positioned card. */
function GarcyPersonChipMarkup({ name, role, company, avatarSrc, onPlay, playLabel = `Play ${name}'s testimonial`, engine = true }: GarcyPersonChipProps) {
  const ref = useRef<HTMLButtonElement>(null);
  useEngine(ref, (button) => {
    if (engine) setupPixelPlay(button, reducedMotion());
  });
  if (avatarSrc) {
    return (
      <div className="person">
        <img src={avatarSrc} alt="" width={45} height={45} loading="lazy" />
        <p>
          {name}
          <span>{role}</span>
          <span>{company}</span>
        </p>
      </div>
    );
  }
  return (
    <button ref={ref} className="person video-play" type="button" data-person={name} aria-label={playLabel} onClick={onPlay}>
      <span className="play-square">
        <img src={ICONS.play} alt="" width={45} height={45} />
        <canvas className="play-pixels" width={90} height={90} aria-hidden="true" />
      </span>
      <span className="person-label">
        {name}
        <span>{role}</span>
        <span>{company}</span>
      </span>
    </button>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyPersonChip(props: GarcyPersonChipProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyPersonChipMarkup {...props} />
    </div>
  );
}

export default GarcyPersonChip;
