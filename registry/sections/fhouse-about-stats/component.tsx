"use client";

import { FhousePillButton } from "@registry/ui/fhouse-pill-button/component";
import { FhouseStatCard, type FhouseStatVariant } from "@registry/ui/fhouse-stat-card/component";
import { RateCallout, type FhouseRateMetric } from "./RateCallout";
import styles from "./styles.module.css";

export interface FhousePillarItem {
  number: string;
  title: string;
}

export interface FhouseStatItem {
  value: string;
  label: string;
  variant: FhouseStatVariant;
  offset?: "none" | "mid" | "right";
}

export interface FhouseAboutStatsProps {
  id?: string;
  leadLineOne?: string;
  brandWord?: string;
  brandMark?: string;
  leadLineTwo?: string;
  leadLineThree?: string;
  subheadTitle?: string;
  subheadBody?: string;
  pillarsLeft?: FhousePillarItem[];
  pillarsRight?: FhousePillarItem[];
  topCtaLabel?: string;
  topCtaHref?: string;
  showTopCta?: boolean;
  featureImage?: string;
  featureImageAlt?: string;
  stats?: FhouseStatItem[];
  showStats?: boolean;
  ratesIntroTitle?: string;
  ratesIntroBody?: string;
  rates?: [FhouseRateMetric, FhouseRateMetric];
  showRates?: boolean;
  bottomCtaLabel?: string;
  bottomCtaHref?: string;
  showBottomCta?: boolean;
}

const DEFAULT_PILLARS_LEFT: FhousePillarItem[] = [
  { number: "01", title: "On-Demand Capital, Anytime" },
  { number: "02", title: "Tailored Financing for Every Deal" },
];

const DEFAULT_PILLARS_RIGHT: FhousePillarItem[] = [
  { number: "03", title: "Funding Solutions, Coast to Coast" },
  { number: "04", title: "Designed for Long-Term Growth" },
];

const DEFAULT_STATS: FhouseStatItem[] = [
  { value: "18", label: "Custom Loan Products", variant: "purple", offset: "none" },
  { value: "99%", label: "Client Success Rate", variant: "blue", offset: "mid" },
  { value: "$25B", label: "In Lending Experience", variant: "mint", offset: "right" },
  { value: "10", label: "Days Average Close Time", variant: "charcoal", offset: "none" },
  { value: "01", label: "Mission", variant: "concrete", offset: "mid" },
];

const DEFAULT_RATES: [FhouseRateMetric, FhouseRateMetric] = [
  { whole: "9.", startDecimals: 99, endDecimals: 50, suffix: "%", label: "Bridge Financing" },
  { whole: "6.", startDecimals: 99, endDecimals: 50, suffix: "%", label: "30 Year Loans" },
];

export function FhouseAboutStats({
  id,
  leadLineOne = "Whether you're a seasoned investor or new to real estate,",
  brandWord = "Keystone",
  brandMark = "®",
  leadLineTwo = "delivers flexible capital, data-backed insights",
  leadLineThree = "and expert guidance, helping you invest with confidence.",
  subheadTitle = "Direct Capital, Broad Market Opportunities.",
  subheadBody = "Our team pairs deep real estate underwriting expertise with modern analytical tools, elevating investment property financing across every market cycle.",
  pillarsLeft = DEFAULT_PILLARS_LEFT,
  pillarsRight = DEFAULT_PILLARS_RIGHT,
  topCtaLabel = "Apply Now",
  topCtaHref = "#apply",
  showTopCta = true,
  featureImage,
  featureImageAlt = "Architectural residential property render",
  stats = DEFAULT_STATS,
  showStats = true,
  ratesIntroTitle = "Our Offerings",
  ratesIntroBody = "With interest rates as low as 9.50% for bridge financing and 6.50% for 30 year loans, we offer solutions tailored to your investment financing needs.",
  rates = DEFAULT_RATES,
  showRates = true,
  bottomCtaLabel = "Contact Us",
  bottomCtaHref = "#footer",
  showBottomCta = true,
}: FhouseAboutStatsProps) {
  return (
    <section id={id} className={styles.section}>
      <div className={styles.introContainer}>
        <p className={styles.heading3}>{leadLineOne}</p>
        <div className={styles.brandRow}>
          <div className={styles.registeredFlex}>
            <p className={`${styles.heading3} ${styles.heading3Bold}`}>{brandWord}</p>
            {brandMark && <span className={styles.trademark}>{brandMark}</span>}
          </div>
          <p className={styles.heading3}>{leadLineTwo}</p>
        </div>
        <p className={styles.heading3}>{leadLineThree}</p>
      </div>

      <div className={styles.gridContainer}>
        <div className={styles.introGrid}>
          <div className={styles.subheadFlex}>
            <h2 className={`${styles.bodyCopy} ${styles.bodyBold}`}>{subheadTitle}</h2>
            <p className={styles.bodyCopy}>{subheadBody}</p>
          </div>
        </div>

        <div className={`${styles.introGrid} ${styles.pillarsGrid}`}>
          {[pillarsLeft, pillarsRight].map((col, colIdx) => (
            <div key={colIdx} className={styles.pillarCol}>
              <div className={`${styles.divider} ${styles.dividerTop}`} />
              {col.map((item, idx) => (
                <div key={item.number} className={styles.pillarBlock}>
                  <div className={`${styles.pillarRow}${idx > 0 ? ` ${styles.pillarRowSpaced}` : ""}`}>
                    <div className={styles.numberDiv}>
                      <p className={styles.bodyCopy}>{item.number}</p>
                    </div>
                    <p className={`${styles.bodyCopy} ${styles.bodyBold}`}>{item.title}</p>
                  </div>
                  {idx === 0 && <div className={styles.divider} />}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {showTopCta && (
        <div className={styles.buttonRow}>
          <FhousePillButton label={topCtaLabel} href={topCtaHref} variant="concrete" />
        </div>
      )}

      {showStats && (
        <div className={styles.statsContainer}>
          <div className={styles.renderWrap}>
            <div className={styles.renderHeight}>
              {featureImage && (
                <img src={featureImage} alt={featureImageAlt} loading="lazy" className={styles.renderImg} />
              )}
            </div>
          </div>

          <div className={`${styles.introGrid} ${styles.statsGrid}`}>
            {stats.map((stat) => (
              <FhouseStatCard
                key={stat.label}
                value={stat.value}
                label={stat.label}
                variant={stat.variant}
                className={
                  stat.offset === "mid"
                    ? styles.statMid
                    : stat.offset === "right"
                      ? styles.statRight
                      : undefined
                }
              />
            ))}
          </div>
        </div>
      )}

      {showRates && (
        <RateCallout introTitle={ratesIntroTitle} introBody={ratesIntroBody} rates={rates} />
      )}

      {showBottomCta && (
        <div className={`${styles.buttonRow} ${styles.buttonRowPadded}`}>
          <FhousePillButton label={bottomCtaLabel} href={bottomCtaHref} variant="concrete" />
        </div>
      )}
    </section>
  );
}
