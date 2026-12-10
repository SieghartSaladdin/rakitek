"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { trackSpotlight } from "./spotlight";
import styles from "./styles.module.css";

export interface GarcyStageShellProps {
  /** stage: one fixed rounded screen where scenes stack on top of each other; scroll: the rounded surface grows with the page. */
  mode?: "stage" | "scroll";
  /** Scenes or page sections. */
  children: ReactNode;
  /** Header, audio dock and other chrome laid over every scene. */
  chrome?: ReactNode;
  /** Dialogs (search, contact) rendered outside the clipped stage. */
  overlays?: ReactNode;
  mainId?: string;
  skipLinkLabel?: string;
  ariaLabel?: string;
  /** Soft cursor light over every scene (fine pointers, motion allowed). */
  spotlight?: boolean;
  /** soft: faint vignette that follows the cursor; deep: darker vignette that stays on, masked clear around the bottom controls. */
  spotlightTone?: "soft" | "deep";
  /** Blur and desaturate the stage while a dialog sits on top of it. */
  dimmed?: boolean;
  /** Short screen-disruption shake while a dialog opens. */
  disrupting?: boolean;
}

export function GarcyStageShell({
  mode = "stage",
  children,
  chrome,
  overlays,
  mainId = "content",
  skipLinkLabel = "Skip to content",
  ariaLabel,
  spotlight = true,
  spotlightTone = "soft",
  dimmed = false,
  disrupting = false,
}: GarcyStageShellProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => (spotlight && stageRef.current ? trackSpotlight(stageRef.current) : undefined), [spotlight]);
  const stageClass = [styles.stage, dimmed ? styles.dimmed : "", disrupting ? styles.disrupting : ""].filter(Boolean).join(" ");
  return (
    <div className={`${styles.shell} ${mode === "stage" ? styles.modeStage : styles.modeScroll}`}>
      <a className={styles.skip} href={`#${mainId}`}>
        {skipLinkLabel}
      </a>
      <div ref={stageRef} className={stageClass}>
        <main id={mainId} className={styles.scenes} aria-label={ariaLabel}>
          {children}
        </main>
        {spotlight && <div className={`${styles.spotlight} ${spotlightTone === "deep" ? styles.deep : ""}`} aria-hidden="true" />}
        {chrome && <div className={styles.chrome}>{chrome}</div>}
      </div>
      {overlays}
    </div>
  );
}

export default GarcyStageShell;
