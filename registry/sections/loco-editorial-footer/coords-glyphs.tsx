"use client";

import styles from "./styles.module.css";

export function DiamondGlyph({ letter = "M" }: { letter?: string }) {
  return (
    <span aria-hidden="true" className={styles.glyph}>
      <svg className={styles.glyphSvg} viewBox="0 0 46 34" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polygon points="23,2 44,17 23,32 2,17" />
        <text x="23" y="21" textAnchor="middle" fill="currentColor" stroke="none" fontSize="13" fontWeight="600" fontFamily="sans-serif">
          {letter}
        </text>
      </svg>
    </span>
  );
}

export function CoordGlyph({ lat = "45.5436", lng = "73.6110" }: { lat?: string; lng?: string }) {
  return (
    <span aria-hidden="true" className={styles.glyph}>
      <svg className={styles.glyphSvg} viewBox="0 0 92 34" fill="none" stroke="currentColor" strokeWidth="1.4">
        <text x="46" y="14" textAnchor="middle" fill="currentColor" stroke="none" fontSize="11" fontWeight="600" fontFamily="sans-serif">
          {`← ${lat} →`}
        </text>
        <text x="46" y="29" textAnchor="middle" fill="currentColor" stroke="none" fontSize="11" fontWeight="600" fontFamily="sans-serif">
          {`→ ${lng} ←`}
        </text>
      </svg>
    </span>
  );
}

export function PhoneBoxGlyph({ area = "514", exchange = "555", line = "0192" }: { area?: string; exchange?: string; line?: string }) {
  return (
    <span aria-hidden="true" className={styles.glyph}>
      <svg className={styles.glyphSvg} viewBox="0 0 96 36" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="1" y="2" width="94" height="32" />
        <line x1="40" y1="2" x2="40" y2="34" />
        <line x1="40" y1="18" x2="95" y2="18" />
        <text x="20" y="22" textAnchor="middle" fill="currentColor" stroke="none" fontSize="12" fontWeight="600" fontFamily="sans-serif">
          {area}
        </text>
        <text x="67" y="14" textAnchor="middle" fill="currentColor" stroke="none" fontSize="11" fontWeight="600" fontFamily="sans-serif">
          {exchange}
        </text>
        <text x="67" y="30" textAnchor="middle" fill="currentColor" stroke="none" fontSize="11" fontWeight="600" fontFamily="sans-serif">
          {line}
        </text>
      </svg>
    </span>
  );
}

export function LoopAtGlyph() {
  return (
    <span aria-hidden="true" className={styles.glyph}>
      <svg className={styles.glyphSvg} viewBox="0 0 46 34" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="4" y="5" width="38" height="22" rx="11" />
        <path d="M22 21l-5 6 5 5" />
      </svg>
    </span>
  );
}
