"use client";

import { useLayoutEffect, useRef } from "react";
import { setupArrowReveals, setupButtonPixels } from "./button-effects";
import { reducedMotion } from "./dom";
import { OpeningContinue } from "./OpeningContinue";
import { useEngine } from "./scope";
import { StoryContinue } from "./StoryContinue";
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

/** The source's round scene-continue button (copied from StoryScene and OpeningScene). Place it in a positioned parent. */
export function GarcyContinueArrow({ label = "Continue to final screen", available = true, placement = "story", onClick, engine = true }: GarcyContinueArrowProps) {
  const ref = useRef<HTMLDivElement>(null);
  // The source engines flip these: story.ts toggles `available`, the orchestrator clears `disabled`.
  useLayoutEffect(() => {
    const button = ref.current?.querySelector("button");
    if (button && placement === "story") button.classList.toggle("available", available);
    else if (button) button.disabled = !available;
  }, [available, placement]);
  useEngine(ref, () => {
    if (!engine) return;
    const reduced = reducedMotion();
    setupButtonPixels(reduced);
    setupArrowReveals(reduced);
  });
  return (
    <div ref={ref} data-garcy="" style={{ display: "contents" }} onClick={onClick}>
      {placement === "story" ? <StoryContinue labels={{ continueLabel: label }} /> : <OpeningContinue labels={{ continueLabel: label }} />}
    </div>
  );
}

export default GarcyContinueArrow;
