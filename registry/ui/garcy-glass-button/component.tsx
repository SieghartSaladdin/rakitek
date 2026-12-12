"use client";

import { useRef } from "react";
import { ICONS } from "./assets";
import { setupButtonPixels } from "./button-effects";
import { reducedMotion } from "./dom";
import { useEngine } from "./scope";
import "./defaults.css";
import "./controls.css";

export interface GarcyGlassButtonProps {
  /** Frosted pill pair of the source gallery: a dim Back pill and a lighter Continue pill. Omit one to hide it. */
  backLabel?: string;
  nextLabel?: string;
  onBack?: () => void;
  onNext?: () => void;
  navLabel?: string;
  /** Hover/focus pixel pulse into the highlight colour (`setupButtonPixels` from the source). */
  engine?: boolean;
}

/** The source's `.project-controls`: glass pills centred on the scene's continue baseline. Place it in a positioned parent. */
function GarcyGlassButtonMarkup({ backLabel = "Back", nextLabel = "Continue", onBack, onNext, navLabel = "Project gallery navigation", engine = true }: GarcyGlassButtonProps) {
  const ref = useRef<HTMLElement>(null);
  useEngine(ref, () => {
    if (engine) setupButtonPixels(reducedMotion());
  });
  return (
    <nav ref={ref} className="project-controls" aria-label={navLabel}>
      {backLabel && (
        <button className="projects-back" type="button" onClick={onBack}>
          <img src={ICONS.back} alt="" width={10} height={10} />
          {backLabel}
        </button>
      )}
      {nextLabel && (
        <button className="projects-next" type="button" onClick={onNext}>
          {nextLabel}
          <img src={ICONS.forward} alt="" width={10} height={10} />
        </button>
      )}
    </nav>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyGlassButton(props: GarcyGlassButtonProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyGlassButtonMarkup {...props} />
    </div>
  );
}

export default GarcyGlassButton;
