"use client";

import { useState, type MouseEventHandler, type ReactNode } from "react";
import { GarcyCommandBar, type GarcyCommandBarProps } from "@registry/ui/garcy-command-bar/component";
import { AudioDock, type GarcyAudioTrack } from "./audio-dock";
import { PulseButton } from "./pulse-button";
import styles from "./styles.module.css";

export type { GarcyAudioTrack };

export interface GarcySiteChromeProps {
  id?: string;
  /** standalone renders its own rounded stage; overlay sits on top of a parent stage. */
  layout?: "standalone" | "overlay";
  logoLabel?: string;
  logoHref?: string;
  logoAriaLabel?: string;
  /** Called on logo click (e.g. to replay a scene instead of following logoHref). */
  onLogoClick?: MouseEventHandler<HTMLAnchorElement>;
  /** Custom logo node (e.g. an inline SVG); replaces the text wordmark. */
  logo?: ReactNode;
  commandBar?: GarcyCommandBarProps;
  showCommandBar?: boolean;
  tracks?: GarcyAudioTrack[];
  showAudioDock?: boolean;
  audioGroupLabel?: string;
  playLabel?: string;
  pauseLabel?: string;
  sinceLabel?: string;
  showSinceLabel?: boolean;
  showMotionToggle?: boolean;
  motionPauseLabel?: string;
  motionPlayLabel?: string;
  onMotionChange?: (paused: boolean) => void;
  /** Optional scene content rendered beneath the chrome (standalone layout only). */
  children?: ReactNode;
}

export function GarcySiteChrome({
  id,
  layout = "standalone",
  logoLabel = "studio*name",
  logoHref = "/",
  logoAriaLabel = "Home",
  onLogoClick,
  logo,
  commandBar,
  showCommandBar = true,
  tracks = [],
  showAudioDock = true,
  audioGroupLabel = "Audio controls",
  playLabel = "Play",
  pauseLabel = "Pause",
  sinceLabel = "Joy through design since 2008",
  showSinceLabel = true,
  showMotionToggle = true,
  motionPauseLabel = "Pause motion",
  motionPlayLabel = "Resume motion",
  onMotionChange,
  children,
}: GarcySiteChromeProps) {
  const [paused, setPaused] = useState(false);
  return (
    <div id={id} className={`${styles.chrome} ${styles[layout]}`}>
      {children}
      <header className={styles.header}>
        <a className={styles.logo} href={logoHref} aria-label={logoAriaLabel} onClick={onLogoClick}>
          {logo ?? <span className={styles.wordmark}>{logoLabel}</span>}
        </a>
        {showCommandBar && (
          <div className={styles.actions}>
            <GarcyCommandBar {...commandBar} />
          </div>
        )}
      </header>
      {showAudioDock && tracks.length > 0 && <AudioDock tracks={tracks} groupLabel={audioGroupLabel} playLabel={playLabel} pauseLabel={pauseLabel} />}
      {showSinceLabel && <p className={styles.since}>{sinceLabel}</p>}
      {showMotionToggle && (
        <PulseButton
          className={styles.motion}
          aria-pressed={paused}
          aria-label={paused ? motionPlayLabel : motionPauseLabel}
          title={paused ? motionPlayLabel : motionPauseLabel}
          onClick={() => {
            setPaused((p) => !p);
            onMotionChange?.(!paused);
          }}
        >
          <svg width="10.6" height="11.72" viewBox="0 0 10.6 11.72" fill="none" aria-hidden="true">
            <path d="M5.32 0v11.72M.24 2.92l10.12 5.86M.24 8.78l10.12-5.86" stroke="currentColor" strokeWidth=".93" />
          </svg>
        </PulseButton>
      )}
    </div>
  );
}

export default GarcySiteChrome;
