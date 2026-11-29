"use client";

import React from "react";
import styles from "./styles.module.css";

export interface EraResidenceCardProps {
  id?: string;
  href?: string;
  typeLabel?: string;
  completionLabel?: string;
  unitHeading?: string;
  locationMeta?: string;
  primarySpec?: string;
  secondarySpec?: string;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  showDecorFrame?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}

function CornerDiagonal({ reverse = false }: { reverse?: boolean }) {
  return (
    <svg width="100%" height="100%" aria-hidden="true">
      <line
        x1="0%"
        y1={reverse ? "0%" : "100%"}
        x2="100%"
        y2={reverse ? "100%" : "0%"}
        strokeWidth="1"
        stroke="currentColor"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function EdgeLine({ vertical = false }: { vertical?: boolean }) {
  return (
    <svg width="100%" height="100%" aria-hidden="true">
      <line
        x1={vertical ? "50%" : "0%"}
        y1={vertical ? "0%" : "50%"}
        x2={vertical ? "50%" : "100%"}
        y2={vertical ? "100%" : "50%"}
        strokeWidth="1"
        stroke="currentColor"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function EraResidenceCard({
  id,
  href = "#unit-111",
  typeLabel = "Ground floor + basement",
  completionLabel = "Q4 2026",
  unitHeading = "No. 111",
  locationMeta = "Block A · Floor 1",
  primarySpec = "3 bed / 184 m2",
  secondarySpec = "+ 42 m2 terrace",
  imageSrc,
  imageAlt = "Architectural floor plan",
  ariaLabel,
  showDecorFrame = true,
  onClick,
  className = "",
}: EraResidenceCardProps) {
  return (
    <a
      id={id}
      href={href}
      aria-label={ariaLabel ?? `${unitHeading} ${typeLabel}`}
      className={`${styles.card} ${className}`.trim()}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick(e);
        }
      }}
    >
      <div className={styles.topRow}>
        <span className={styles.labelBold}>{typeLabel}</span>
        {completionLabel && <span className={styles.labelReg}>{completionLabel}</span>}
      </div>

      <div className={styles.gap24} />

      <div className={styles.mediaBox}>
        {imageSrc ? (
          <img src={imageSrc} alt={imageAlt} className={styles.mediaImg} />
        ) : (
          <div className={styles.mediaFallback}>
            <svg width="72%" height="72%" viewBox="0 0 240 160" fill="none" aria-hidden="true">
              <rect x="16" y="16" width="208" height="128" stroke="currentColor" strokeWidth="1.2" />
              <line x1="112" y1="16" x2="112" y2="144" stroke="currentColor" strokeWidth="1" />
              <line x1="16" y1="84" x2="112" y2="84" stroke="currentColor" strokeWidth="1" />
              <line x1="112" y1="74" x2="224" y2="74" stroke="currentColor" strokeWidth="1" />
              <path d="M112 42 A20 20 0 0 1 132 62" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
              <path d="M58 84 A18 18 0 0 1 76 102" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
            </svg>
          </div>
        )}
      </div>

      <div className={styles.gap24} />

      <div className={styles.bottomRow}>
        <div>
          <div className={styles.unitTitle}>{unitHeading}</div>
          <div className={styles.gap8} />
          <div className={styles.labelReg}>{locationMeta}</div>
        </div>
        <div className={styles.specsCol}>
          <div className={styles.labelBold}>{primarySpec}</div>
          {secondarySpec && <div className={styles.labelReg}>{secondarySpec}</div>}
        </div>
      </div>

      {showDecorFrame && (
        <div className={styles.decor} aria-hidden="true">
          <div className={styles.edgeLeft}><EdgeLine vertical /></div>
          <div className={styles.cornerLT}><CornerDiagonal /></div>
          <div className={styles.edgeTop}><EdgeLine /></div>
          <div className={styles.cornerRT}><CornerDiagonal reverse /></div>
          <div className={styles.edgeRight}><EdgeLine vertical /></div>
          <div className={styles.cornerRB}><CornerDiagonal /></div>
          <div className={styles.edgeBottom}><EdgeLine /></div>
          <div className={styles.cornerLB}><CornerDiagonal reverse /></div>
        </div>
      )}
    </a>
  );
}
