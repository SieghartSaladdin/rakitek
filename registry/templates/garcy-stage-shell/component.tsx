"use client";

import { useRef, type ReactNode, type RefObject } from "react";
import { useEngine } from "./scope";
import { setupSpotlight } from "./spotlight";
import "./defaults.css";
import "./stage.css";

export interface GarcyStageShellProps {
  /** Scenes, stacked in the fixed stage (they position themselves with `inset: 0`). */
  children?: ReactNode;
  /** Header, dock and labels drawn over every scene, after the spotlight layer (source order). */
  chrome?: ReactNode;
  /** Dialogs and players outside the clipped stage. */
  overlays?: ReactNode;
  /** Initial `data-phase`; an orchestrator updates it on the element directly. */
  phase?: string;
  ariaLabel?: string;
  /** Cursor spotlight (`setupSpotlight` from the source). The demo page sets false and runs its own copy. */
  engine?: boolean;
  /** The stage element, for a host orchestrator that mounts on it (the demo page). */
  stageRef?: RefObject<HTMLElement | null>;
}

/** The source's page frame (the `main.stage` of Experience.tsx; the host paints the paper page behind it): a 4px paper bezel around one fixed, rounded, clipped stage with a soft cursor spotlight. */
export function GarcyStageShell({ children, chrome, overlays, phase = "next", ariaLabel, engine = true, stageRef }: GarcyStageShellProps) {
  const own = useRef<HTMLElement>(null);
  const ref = stageRef ?? own;
  useEngine(ref, (root) => {
    if (engine) setupSpotlight(root);
  });
  return (
    <>
      <main ref={ref} data-rk-garcy="" className="stage" data-phase={phase} aria-label={ariaLabel}>
        {children}
        <div className="spotlight" aria-hidden="true" />
        {chrome}
      </main>
      {overlays}
    </>
  );
}

export default GarcyStageShell;
