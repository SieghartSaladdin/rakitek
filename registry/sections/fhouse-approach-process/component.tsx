"use client";

import { ProcessSplit, type FhouseProcessStep } from "./ProcessSplit";
import styles from "./styles.module.css";

export interface FhouseApproachProcessProps {
  id?: string;
  processId?: string;
  approachHeading?: string;
  approachSubhead?: string;
  approachBody?: string;
  plotImage?: string;
  plotImageAlt?: string;
  showPlotVisual?: boolean;
  approachItems?: FhouseProcessStep[];
  processTitle?: string;
  processSteps?: FhouseProcessStep[];
  processImage?: string;
  processImageAlt?: string;
  ctaLabel?: string;
  ctaBrandWord?: string;
  ctaBrandMark?: string;
  ctaTagline?: string;
  ctaHref?: string;
  showCtaCard?: boolean;
}

const DEFAULT_APPROACH_ITEMS: FhouseProcessStep[] = [
  {
    number: "01",
    title: "Data-Driven Insights",
    description: "Use live analytics to track market trends and maximize your returns.",
  },
  {
    number: "02",
    title: "Smarter, Faster Financing",
    description: "Our underwriting tech offers custom financing with efficiency and transparency.",
  },
  {
    number: "03",
    title: "Optimized Portfolio Growth",
    description: "Compare investment scenarios, minimize risk, and achieve stronger ROI.",
  },
  {
    number: "04",
    title: "Real-Time Market Intelligence",
    description: "Access live data on property performance, market trends, and financial projections.",
  },
  {
    number: "05",
    title: "Clear, Stress-Free Investing",
    description: "From analysis to execution, we help you make confident decisions with ease.",
  },
];

const DEFAULT_PROCESS_STEPS: FhouseProcessStep[] = [
  {
    number: "01",
    title: "Streamlined Progress",
    description:
      "Our streamlined process removes paperwork and delays. Apply in minutes, get approved faster, and move forward with confidence.",
  },
  {
    number: "02",
    title: "Flexible Financing, Tailored to You",
    description:
      "From short-term loans to long-term funding, our diverse financing options adapt to your investment strategy and goals.",
  },
  {
    number: "03",
    title: "Reliable and Proven",
    description:
      "With modern underwriting technology and expert-backed insights, we ensure a smooth, transparent, and dependable funding experience every time.",
  },
  {
    number: "04",
    title: "Growth-Focused, Investor First",
    description:
      "We do more than fund deals. We support your long-term growth with smart capital, strategic insights, and analytical tools to maximize ROI.",
  },
];

export function FhouseApproachProcess({
  id,
  processId,
  approachHeading = "Modern Financing",
  approachSubhead = "Investment Property Financing, Reinvented.",
  approachBody = "At Northstone, our analytical underwriting technology guides every decision. Our structured approach evaluates your investment goals in real time, delivering tailored financing solutions that are faster, smarter, and built directly for your portfolio needs.",
  plotImage,
  plotImageAlt = "Isometric architectural landscape illustration",
  showPlotVisual = true,
  approachItems = DEFAULT_APPROACH_ITEMS,
  processTitle = "Process",
  processSteps = DEFAULT_PROCESS_STEPS,
  processImage,
  processImageAlt = "Architectural doorway opening toward bright horizon",
  ctaLabel = "Apply Now",
  ctaBrandWord = "Northstone",
  ctaBrandMark = "®",
  ctaTagline = "Smart Capital Built For Data-Driven Investors",
  ctaHref = "#apply",
  showCtaCard = true,
}: FhouseApproachProcessProps) {
  return (
    <div id={id} className={styles.root}>
      <section className={styles.approachSection}>
        <p className={styles.approachHeading}>{approachHeading}</p>

        <div className={styles.approachInner}>
          <div className={styles.subheadWrap}>
            <p className={`${styles.bodyCopy} ${styles.bodyBold} ${styles.centerText}`}>
              {approachSubhead}
            </p>
            <p className={`${styles.bodyCopy} ${styles.centerText}`}>{approachBody}</p>
          </div>

          {showPlotVisual && (
            <div className={styles.plotContain}>
              {plotImage && (
                <img src={plotImage} alt={plotImageAlt} loading="eager" className={styles.plotImg} />
              )}
            </div>
          )}

          <div className={styles.ledgerList}>
            {approachItems.map((item, idx) => (
              <div key={item.number}>
                <div className={styles.approachRow}>
                  <p className={`${styles.bodyCopy} ${styles.bodyBold}`}>{item.title}</p>
                  <div className={styles.approachRight}>
                    <p className={styles.bodyCopy}>{item.description}</p>
                    <p className={`${styles.bodyCopy} ${styles.rowNum}`}>{item.number}</p>
                  </div>
                </div>
                {idx < approachItems.length - 1 && <div className={styles.divider} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSplit
        processId={processId}
        processTitle={processTitle}
        steps={processSteps}
        imageSrc={processImage}
        imageAlt={processImageAlt}
        ctaLabel={ctaLabel}
        ctaBrandWord={ctaBrandWord}
        ctaBrandMark={ctaBrandMark}
        ctaTagline={ctaTagline}
        ctaHref={ctaHref}
        showCtaCard={showCtaCard}
      />
    </div>
  );
}
