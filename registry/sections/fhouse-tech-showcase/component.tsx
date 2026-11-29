"use client";

import { FhousePillButton } from "@registry/ui/fhouse-pill-button/component";
import styles from "./styles.module.css";

export interface FhouseTechShowcaseProps {
  id?: string;
  titleLines?: [string, string];
  subheadTitle?: string;
  subheadBody?: string;
  ctaLabel?: string;
  ctaHref?: string;
  showCta?: boolean;
  backgroundImage?: string;
  backgroundAlt?: string;
}

export function FhouseTechShowcase({
  id,
  titleLines = ["Tech", "powered"],
  subheadTitle = "Discover Tech-Driven Financing",
  subheadBody = "Use real-time analytics for instant deal evaluation. Our platform delivers clear projections, scoring opportunities on demand and giving you the confidence to grow.",
  ctaLabel = "Our Programs",
  ctaHref = "#programs",
  showCta = true,
  backgroundImage,
  backgroundAlt = "Architectural dark concrete backdrop showcasing mobile property analytics",
}: FhouseTechShowcaseProps) {
  return (
    <section id={id} className={styles.section}>
      <div className={styles.contentCol}>
        <div className={styles.titleFlex}>
          <div className={styles.titleWrapper}>
            <h3 className={styles.title}>
              {titleLines[0]}
              <br />
              {titleLines[1]}
            </h3>
          </div>

          <div className={styles.subheadContain}>
            <div className={styles.subheadStack}>
              <div className={styles.copyGroup}>
                <p className={styles.subheadTitle}>{subheadTitle}</p>
                <p className={styles.subheadBody}>{subheadBody}</p>
              </div>
              {showCta && <FhousePillButton label={ctaLabel} href={ctaHref} variant="white" />}
            </div>
          </div>
        </div>
      </div>

      {backgroundImage && (
        <img src={backgroundImage} alt={backgroundAlt} loading="eager" className={styles.bgImage} />
      )}
    </section>
  );
}
