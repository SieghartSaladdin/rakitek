import styles from "./styles.module.css";

/** Rotating circular badge: repeated ring text around an accent disc with a centre glyph. */
export function SpinMark({ text, glyph, label }: { text: string; glyph: string; label: string }) {
  const ring = `${text} • `.repeat(2);
  return (
    <svg className={styles.mark} viewBox="0 0 564 559" role="img" aria-label={label}>
      <defs>
        <path id="garcy-finale-ring" d="M282 279.5m-226 0a226 226 0 1 1 452 0a226 226 0 1 1 -452 0" />
      </defs>
      <circle cx="282" cy="279.5" r="174" className={styles.markDisc} />
      <text className={styles.markRing}>
        <textPath href="#garcy-finale-ring" textLength="1410" lengthAdjust="spacingAndGlyphs">
          {ring}
        </textPath>
      </text>
      <text x="282" y="352" textAnchor="middle" className={styles.markGlyph}>
        {glyph}
      </text>
    </svg>
  );
}
