"use client";

import React from "react";
import styles from "./styles.module.css";

export interface EraSliderPaginationProps {
  id?: string;
  current?: number;
  total?: number;
  progress?: number;
  prevAriaLabel?: string;
  nextAriaLabel?: string;
  tone?: "on-light" | "on-color" | "on-dark";
  onPrev?: () => void;
  onNext?: () => void;
  className?: string;
}

export function EraSliderPagination({
  id,
  current = 0,
  total = 3,
  progress = 42,
  prevAriaLabel = "Previous slide",
  nextAriaLabel = "Next slide",
  tone = "on-light",
  onPrev,
  onNext,
  className = "",
}: EraSliderPaginationProps) {
  const safeTotal = Math.max(1, total);
  const safeCurrent = ((current % safeTotal) + safeTotal) % safeTotal;
  const currentNum = safeCurrent + 1;
  const nextNum = safeCurrent === safeTotal - 1 ? 1 : safeCurrent + 2;
  const clampedProgress = Math.min(100, Math.max(0, progress));

  const toneClass =
    tone === "on-color"
      ? styles.toneOnColor
      : tone === "on-dark"
        ? styles.toneOnDark
        : styles.toneOnLight;

  return (
    <div id={id} className={`${styles.pag} ${toneClass} ${className}`.trim()}>
      <button
        type="button"
        className={styles.prevBtn}
        aria-label={prevAriaLabel}
        onClick={onPrev}
      >
        <span className={styles.icon} aria-hidden="true">
          <svg width="100%" height="100%" viewBox="0 0 16 16" fill="none">
            <path
              d="M10.4717 12.4717C10.2113 12.7321 9.78866 12.7321 9.52831 12.4717L5.52831 8.47173C5.26796 8.21138 5.26796 7.78872 5.52831 7.52837L9.52831 3.52837C9.78866 3.26802 10.2113 3.26802 10.4717 3.52837C10.732 3.78872 10.732 4.21138 10.4717 4.47173L6.94335 8.00005L10.4717 11.5284C10.732 11.7887 10.732 12.2114 10.4717 12.4717Z"
              fill="currentColor"
            />
          </svg>
        </span>
        <span className={styles.labelBox}>
          <span className={styles.num}>{currentNum}</span>
        </span>
      </button>

      <div className={styles.progress} role="progressbar" aria-valuenow={Math.round(clampedProgress)} aria-valuemin={0} aria-valuemax={100}>
        <div className={styles.progressFill} style={{ width: `${clampedProgress}%` }} />
      </div>

      <button
        type="button"
        className={styles.nextBtn}
        aria-label={nextAriaLabel}
        onClick={onNext}
      >
        <span className={styles.labelBox}>
          <span className={styles.num}>{nextNum}</span>
        </span>
        <span className={styles.icon} aria-hidden="true">
          <svg width="100%" height="100%" viewBox="0 0 16 16" fill="none">
            <path
              d="M5.52833 3.52827C5.78868 3.26792 6.21134 3.26792 6.47169 3.52827L10.4717 7.52827C10.732 7.78862 10.732 8.21128 10.4717 8.47163L6.47169 12.4716C6.21134 12.732 5.78868 12.732 5.52833 12.4716C5.26798 12.2113 5.26798 11.7886 5.52833 11.5283L9.05665 7.99995L5.52833 4.47163C5.26798 4.21128 5.26798 3.78862 5.52833 3.52827Z"
              fill="currentColor"
            />
          </svg>
        </span>
      </button>
    </div>
  );
}
