"use client";

import { FhousePillButton } from "@registry/ui/fhouse-pill-button/component";
import { PhonePreview, type HeroPhoneMetric } from "./PhonePreview";
import styles from "./styles.module.css";

export interface FhouseHeroProps {
  id?: string;
  titleLines?: [string, string, string];
  subheadPrefix?: string;
  subheadHighlight?: string;
  ctaLabel?: string;
  ctaHref?: string;
  desktopImage?: string;
  mobileImage?: string;
  imageAlt?: string;
  showPhonePreview?: boolean;
  phoneAddress?: string;
  phoneLocation?: string;
  phoneValuationLabel?: string;
  phoneValuationValue?: string;
  phonePriorLabel?: string;
  phonePriorValue?: string;
  phoneHorizonLabel?: string;
  phoneHorizonValue?: string;
  phoneRows?: HeroPhoneMetric[];
}

const DEFAULT_PHONE_ROWS: HeroPhoneMetric[] = [
  { label: "Status", value: "Clear To Close", isBadge: true },
  { label: "Loan Purpose", value: "Purchase" },
  { label: "Term", value: "30 Years I/O" },
  { label: "Loan Amount", value: "$755,929" },
  { label: "LTV", value: "80%" },
  { label: "DSCR", value: "1.35" },
];

function HeroArrow({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 5.48004L5.12878 0L30 0V24.6605L24.3272 30V17.7874C24.3272 14.8148 24.3567 12.1218 24.4182 9.70593L4.49358 29.4432L0.544933 25.124L20.4695 5.38767C18.1093 5.44982 15.4614 5.48004 12.5267 5.48004L0 5.48004Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function FhouseHero({
  id,
  titleLines = ["Opening", "More", "Doors"],
  subheadPrefix = "Smart Capital Built For ",
  subheadHighlight = "Data-Driven Investors",
  ctaLabel = "Apply Now",
  ctaHref = "#apply",
  desktopImage,
  mobileImage,
  imageAlt = "Architectural isometric residential property render",
  showPhonePreview = true,
  phoneAddress = "9876 Lexington Ave",
  phoneLocation = "New York, NY 11221",
  phoneValuationLabel = "Current Value",
  phoneValuationValue = "$950K",
  phonePriorLabel = "Last Year",
  phonePriorValue = "$917K",
  phoneHorizonLabel = "5 Years",
  phoneHorizonValue = "$1.19M",
  phoneRows = DEFAULT_PHONE_ROWS,
}: FhouseHeroProps) {
  return (
    <section id={id} className={styles.section}>
      <div className={styles.contentCol}>
        <div className={styles.titleFlex}>
          <div className={styles.titleWrapper}>
            {titleLines.map((line, idx) => (
              <div
                key={`${line}-${idx}`}
                className={`${styles.titleContain}${idx > 0 ? ` ${styles.titleContainOffset}` : ""}`}
              >
                <div className={styles.heroTitle}>{line}</div>
              </div>
            ))}
          </div>

          <div className={styles.subheadContain}>
            <h1 className={styles.subhead}>
              {subheadPrefix}
              <span className={styles.subheadStrong}>{subheadHighlight}</span>
            </h1>
            <FhousePillButton
              label={ctaLabel}
              href={ctaHref}
              variant="purple"
              className={styles.mobileCta}
            />
          </div>
        </div>

        <a href={ctaHref} className={styles.heroLink}>
          <span className={styles.ctaText}>{ctaLabel}</span>
          <span className={styles.arrowContain}>
            <HeroArrow className={`${styles.arrow} ${styles.arrowFirst}`} />
            <HeroArrow className={`${styles.arrow} ${styles.arrowSecond}`} />
          </span>
        </a>
      </div>

      {showPhonePreview && (
        <div className={styles.visualCol}>
          <PhonePreview
            address={phoneAddress}
            location={phoneLocation}
            valuationLabel={phoneValuationLabel}
            valuationValue={phoneValuationValue}
            priorLabel={phonePriorLabel}
            priorValue={phonePriorValue}
            horizonLabel={phoneHorizonLabel}
            horizonValue={phoneHorizonValue}
            rows={phoneRows}
          />
        </div>
      )}

      {desktopImage && (
        <img
          src={desktopImage}
          alt={imageAlt}
          loading="eager"
          className={`${styles.bgImage} ${styles.bgDesktop}`}
        />
      )}
      {mobileImage && (
        <img
          src={mobileImage}
          alt={imageAlt}
          loading="eager"
          className={`${styles.bgImage} ${styles.bgMobile}`}
        />
      )}
    </section>
  );
}
