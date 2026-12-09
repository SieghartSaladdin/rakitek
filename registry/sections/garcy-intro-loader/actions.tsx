"use client";

import { useRef } from "react";
import { usePixelPulse } from "@registry/ui/garcy-glass-button/component";
import styles from "./actions.module.css";

interface EnterActionsProps {
  primaryLabel: string;
  primaryNotes: string[];
  primaryAriaLabel?: string;
  secondaryLabel: string;
  showSecondary: boolean;
  onEnter: (primary: boolean) => void;
}

const BARS = [5, 10, 14, 8, 12, 15, 9, 6, 11, 13, 7, 4];

/** The two enter buttons; hover/focus pixelates each into the highlight colour. */
export function EnterActions({ primaryLabel, primaryNotes, primaryAriaLabel, secondaryLabel, showSecondary, onEnter }: EnterActionsProps) {
  const primaryRef = useRef<HTMLButtonElement | null>(null);
  const primaryPixels = useRef<HTMLCanvasElement | null>(null);
  const secondaryRef = useRef<HTMLButtonElement | null>(null);
  const secondaryPixels = useRef<HTMLCanvasElement | null>(null);
  const primary = usePixelPulse(primaryRef, primaryPixels, true);
  const secondary = usePixelPulse(secondaryRef, secondaryPixels, showSecondary);
  const cls = (base: string, pulse: { lit: boolean; pulsing: boolean }) => [base, pulse.lit ? styles.lit : "", pulse.pulsing ? styles.pulsing : ""].filter(Boolean).join(" ");
  return (
    <div className={styles.actions}>
      <button ref={primaryRef} className={cls(styles.primary, primary)} type="button" aria-label={primaryAriaLabel} onClick={() => onEnter(true)}>
        <span>{primaryLabel}</span>
        {primaryNotes.length > 0 && (
          <span className={styles.notes}>
            {primaryNotes.map((note) => (
              <span key={note}>{note}</span>
            ))}
          </span>
        )}
        <svg className={styles.art} width="52.5" height="15.6" viewBox="0 0 52.5 15.6" fill="currentColor" aria-hidden="true">
          {BARS.map((h, i) => (
            <rect key={i} x={i * 4.5} y={(15.6 - h) / 2} width="1.6" height={h} rx=".8" />
          ))}
        </svg>
        <canvas ref={primaryPixels} className={styles.pixels} aria-hidden="true" />
      </button>
      {showSecondary && (
        <button ref={secondaryRef} className={cls(styles.secondary, secondary)} type="button" onClick={() => onEnter(false)}>
          {secondaryLabel}
          <canvas ref={secondaryPixels} className={styles.pixels} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
