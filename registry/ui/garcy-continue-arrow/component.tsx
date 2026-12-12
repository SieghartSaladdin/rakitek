"use client";

import { useRef } from "react";
import { setupArrowReveals, setupButtonPixels } from "./button-effects";
import { reducedMotion } from "./dom";
import { useEngine } from "./scope";
import "./defaults.css";
import "./continue.css";

export interface GarcyContinueArrowProps {
  label?: string;
  /** Hidden until its scene is ready; becoming available materialises the arrow and bounces it in. */
  available?: boolean;
  /** `story`: the low placement under the testimonial rail; `scene`: the shared 75px continue baseline. */
  placement?: "story" | "scene";
  onClick?: () => void;
  /** Canvas arrow materialise and pixel pulse from the source engine. */
  engine?: boolean;
}

/** The source's round scene-continue button. Place it in a positioned parent. */
function GarcyContinueArrowMarkup({ label = "Continue to final screen", available = true, placement = "story", onClick, engine = true }: GarcyContinueArrowProps) {
  const ref = useRef<HTMLButtonElement>(null);
  useEngine(ref, () => {
    if (!engine) return;
    const reduced = reducedMotion();
    setupButtonPixels(reduced);
    setupArrowReveals(reduced);
  });
  const story = placement === "story";
  return (
    <button
      ref={ref}
      className={`${story ? "story-continue " : ""}section-continue${story && available ? " available" : ""}`}
      type="button"
      aria-label={label}
      disabled={!story && !available}
      onClick={onClick}
    >
      ↓
    </button>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyContinueArrow(props: GarcyContinueArrowProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyContinueArrowMarkup {...props} />
    </div>
  );
}

export default GarcyContinueArrow;
