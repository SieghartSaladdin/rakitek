"use client";

import { useEffect, useRef, type MouseEventHandler } from "react";
import { pixelPlay } from "./play-pixels";
import styles from "./styles.module.css";

export interface GarcyPersonChipProps {
  name: string;
  role?: string;
  company?: string;
  /** avatar: portrait + name; play: white play key + name, rendered as a button that opens a video. */
  kind?: "avatar" | "play";
  avatarSrc?: string;
  avatarAlt?: string;
  onPlay?: MouseEventHandler<HTMLButtonElement>;
  /** Accessible label of the play button, e.g. "Play Ana's testimonial". */
  playLabel?: string;
  /** Hover/focus pixel pulse on the play key. */
  pixelHover?: boolean;
  className?: string;
}

function Lines({ name, role, company, className }: { name: string; role?: string; company?: string; className: string }) {
  return (
    <span className={className}>
      {name}
      {role && <span className={styles.sub}>{role}</span>}
      {company && <span className={styles.sub}>{company}</span>}
    </span>
  );
}

export function GarcyPersonChip({
  name,
  role,
  company,
  kind = "avatar",
  avatarSrc,
  avatarAlt = "",
  onPlay,
  playLabel,
  pixelHover = true,
  className,
}: GarcyPersonChipProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const button = buttonRef.current, svg = svgRef.current, canvas = canvasRef.current;
    if (kind !== "play" || !pixelHover || !button || !svg || !canvas) return;
    return pixelPlay(button, svg, canvas);
  }, [kind, pixelHover]);
  if (kind === "play") {
    return (
      <button
        ref={buttonRef}
        type="button"
        className={[styles.chip, styles.play, className ?? ""].filter(Boolean).join(" ")}
        aria-label={playLabel ?? name}
        onClick={onPlay}
      >
        <span className={styles.playKey} aria-hidden="true">
          <svg ref={svgRef} width="45" height="45" viewBox="0 0 45 45" fill="none">
            <rect width="45" height="45" rx="6" fill="currentColor" />
            <path className={styles.playMark} d="M18.22 28V17l8.56 5.5z" />
          </svg>
          {pixelHover && <canvas ref={canvasRef} className={styles.playPixels} width={90} height={90} />}
        </span>
        <Lines name={name} role={role} company={company} className={styles.playLines} />
      </button>
    );
  }
  return (
    <div className={[styles.chip, className ?? ""].filter(Boolean).join(" ")}>
      {avatarSrc ? (
        <img className={styles.avatar} src={avatarSrc} alt={avatarAlt} width={45} height={45} loading="lazy" />
      ) : (
        <span className={`${styles.avatar} ${styles.placeholder}`} aria-hidden="true" />
      )}
      <Lines name={name} role={role} company={company} className={styles.lines} />
    </div>
  );
}

export default GarcyPersonChip;
