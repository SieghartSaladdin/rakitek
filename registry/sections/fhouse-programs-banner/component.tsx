"use client";

import { FhousePillButton } from "@registry/ui/fhouse-pill-button/component";
import styles from "./styles.module.css";

export interface FhouseProgramsBannerProps {
  id?: string;
  title?: string;
  subtitle?: string;
  supportCopy?: string;
  ctaLabel?: string;
  ctaHref?: string;
  showCta?: boolean;
  backgroundImage?: string;
  backgroundAlt?: string;
}

export function FhouseProgramsBanner({
  id,
  title = "Programs",
  subtitle = "Modern Investment Finance",
  supportCopy = "Capital That's Ready When You Are",
  ctaLabel = "Our Offerings",
  ctaHref = "#offerings",
  showCta = true,
  backgroundImage,
  backgroundAlt = "Architectural brick rooflines against bright blue sky",
}: FhouseProgramsBannerProps) {
  return (
    <section id={id} className={styles.section}>
      <div className={styles.centerWrap}>
        <a href={ctaHref} className={styles.titleLink}>
          <div className={styles.titleTrack}>
            <h2 className={styles.title}>{title}</h2>
            <span className={`${styles.title} ${styles.titleDup}`} aria-hidden="true">
              {title}
            </span>
          </div>
        </a>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>

      <div className={styles.support}>
        <p className={styles.supportCopy}>{supportCopy}</p>
        {showCta && <FhousePillButton label={ctaLabel} href={ctaHref} variant="white" />}
      </div>

      {backgroundImage && (
        <img src={backgroundImage} alt={backgroundAlt} loading="lazy" className={styles.bgImage} />
      )}
    </section>
  );
}
