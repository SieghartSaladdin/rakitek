"use client";

import React from "react";
import { EraCircleButton } from "@registry/ui/era-circle-button/component";
import styles from "./styles.module.css";

export interface EraSeaViewsCtaProps {
  id?: string;
  description?: string;
  titleLines?: [string, string];
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  imageSrc?: string;
  imageAlt?: string;
  showDescription?: boolean;
  showCta?: boolean;
  onCtaClick?: () => void;
  className?: string;
}

export function EraSeaViewsCta({
  id,
  description = "A brief conversation is enough to understand which residence fits your life, whether as a coastal retreat, a seasonal home, or a sanctuary to return to year after year.",
  titleLines = ["Perfect", "sea views"],
  subtitle = "From rooftop terraces",
  ctaLabel = "View available residences",
  ctaHref = "#residences",
  imageSrc = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&q=80&auto=format&fit=crop",
  imageAlt = "Mediterranean coastal horizon from elevated terrace",
  showDescription = true,
  showCta = true,
  onCtaClick,
  className = "",
}: EraSeaViewsCtaProps) {
  return (
    <section id={id} className={`${styles.section} ${className}`.trim()}>
      <div className={styles.container}>
        <div className={styles.wrap}>
          <div className={styles.stage}>
            <div className={styles.gap48} />
            {showDescription && description && (
              <div className={styles.grid}>
                <div className={styles.descCol}>
                  <p className={styles.descText}>{description}</p>
                </div>
              </div>
            )}
            <div className={styles.gap272} />
            <div className={styles.grid}>
              <div className={styles.titleCol}>
                <h2 className={styles.title}>
                  {titleLines[0]}
                  <br />
                  {titleLines[1]}
                </h2>
                {subtitle && (
                  <>
                    <div className={styles.gap32} />
                    <h3 className={styles.subtitle}>{subtitle}</h3>
                  </>
                )}
                {showCta && (
                  <>
                    <div className={styles.gap160} />
                    <div className={styles.btnWrap}>
                      <EraCircleButton
                        label={ctaLabel}
                        href={ctaHref}
                        tone="on-color"
                        onClick={onCtaClick}
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className={styles.bgWrap}>
            {imageSrc && <img src={imageSrc} alt={imageAlt} className={styles.bgImg} />}
            <div className={styles.gradTop} aria-hidden="true" />
            <div className={styles.gradFull} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
