"use client";

import { LocoRuledButton } from "@registry/ui/loco-ruled-button/component";
import { RingCanvas } from "./ring-canvas";
import styles from "./styles.module.css";

export interface LocoTrophySpotlightProps {
  id?: string;
  yearsLabel?: string;
  showYearsLabel?: boolean;
  lines?: [string, string, string];
  ctaLabel?: string;
  ctaHref?: string;
  ctaIcon?: string;
  ctaExternal?: boolean;
  showCta?: boolean;
  mediaSrc?: string;
  mediaAlt?: string;
  crestMonogram?: string;
  crestTopText?: string;
  crestBottomText?: string;
  canvasAriaLabel?: string;
}

export function LocoTrophySpotlight({
  id,
  yearsLabel = "©2008-2026",
  showYearsLabel = true,
  lines = ["Seven Years", "Running", "2018-2024"],
  ctaLabel = "The dynasty",
  ctaHref = "#awards",
  ctaIcon = "→",
  ctaExternal = false,
  showCta = true,
  mediaSrc,
  mediaAlt = "Featured studio recognition",
  crestMonogram = "M",
  crestTopText = "DIGITAL CRAFT RECOGNITION",
  crestBottomText = "2018 - 2024",
  canvasAriaLabel = "Interactive recognition crest showcase",
}: LocoTrophySpotlightProps) {
  return (
    <section id={id} className={styles.section}>
      <div className={styles.summary}>
        {showYearsLabel && <span className={styles.label}>{yearsLabel}</span>}

        <div className={styles.inner}>
          <p className={styles.text}>
            {lines.map((line) => (
              <span key={line} className={styles.textLine}>
                {line}
              </span>
            ))}
          </p>

          {mediaSrc ? (
            <div className={styles.visual}>
              <img src={mediaSrc} alt={mediaAlt} className={styles.mediaImg} loading="lazy" />
            </div>
          ) : (
            <RingCanvas
              monogram={crestMonogram}
              topText={crestTopText}
              bottomText={crestBottomText}
              ariaLabel={canvasAriaLabel}
            />
          )}

          {showCta && (
            <span className={styles.footer}>
              <LocoRuledButton
                label={ctaLabel}
                href={ctaHref}
                icon={ctaIcon}
                external={ctaExternal}
                fullWidth
                noMinWidth
              />
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
