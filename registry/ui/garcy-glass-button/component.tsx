"use client";

import { useLayoutEffect, useRef, type MouseEvent } from "react";
import { ICONS } from "./assets";
import { setupButtonPixels } from "./button-effects";
import { reducedMotion } from "./dom";
import { ProjectControls } from "./ProjectControls";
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

/** The source's `.project-controls` (copied from ProjectsDome): glass pills centred on the scene's continue baseline. Place it in a positioned parent. */
export function GarcyGlassButton({ backLabel = "Back", nextLabel = "Continue", onBack, onNext, navLabel = "Project gallery navigation", engine = true }: GarcyGlassButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    ref.current?.querySelector<HTMLElement>(".projects-back")?.toggleAttribute("hidden", !backLabel);
    ref.current?.querySelector<HTMLElement>(".projects-next")?.toggleAttribute("hidden", !nextLabel);
  }, [backLabel, nextLabel]);
  useEngine(ref, () => {
    if (engine) setupButtonPixels(reducedMotion());
  });
  const click = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as Element;
    if (target.closest(".projects-back")) onBack?.();
    else if (target.closest(".projects-next")) onNext?.();
  };
  return (
    <div ref={ref} data-garcy="" style={{ display: "contents" }} onClick={click}>
      <ProjectControls labels={{ nav: navLabel, back: backLabel, next: nextLabel }} media={ICONS} />
    </div>
  );
}

export default GarcyGlassButton;
