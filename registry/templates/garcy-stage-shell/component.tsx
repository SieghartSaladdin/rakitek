"use client";

import { useRef, type ReactNode } from "react";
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
}

/** The source's page frame: a 4px paper bezel around one fixed, rounded, clipped stage with a soft cursor spotlight. */
function GarcyStageShellMarkup({ children, chrome, overlays, phase = "next", ariaLabel, engine = true }: GarcyStageShellProps) {
  const ref = useRef<HTMLElement>(null);
  useEngine(ref, (root) => {
    if (engine) setupSpotlight(root);
  });
  return (
    <>
      <div aria-hidden="true" style={{ position: "fixed", inset: 0, background: "var(--rk-paper)" }} />
      <main ref={ref} className="stage" data-phase={phase} aria-label={ariaLabel}>
        {children}
        <div className="spotlight" aria-hidden="true" />
        {chrome}
      </main>
      {overlays}
    </>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyStageShell(props: GarcyStageShellProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyStageShellMarkup {...props} />
    </div>
  );
}

export default GarcyStageShell;
