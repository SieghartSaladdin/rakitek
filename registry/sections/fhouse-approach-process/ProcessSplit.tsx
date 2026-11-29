"use client";

import styles from "./process.module.css";

export interface FhouseProcessStep {
  number: string;
  title: string;
  description: string;
}

interface ProcessSplitProps {
  processId?: string;
  processTitle: string;
  steps: FhouseProcessStep[];
  imageSrc?: string;
  imageAlt: string;
  ctaLabel: string;
  ctaBrandWord: string;
  ctaBrandMark: string;
  ctaTagline: string;
  ctaHref: string;
  showCtaCard: boolean;
}

function ProcessArrow({ className }: { className: string }) {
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

export function ProcessSplit({
  processId,
  processTitle,
  steps,
  imageSrc,
  imageAlt,
  ctaLabel,
  ctaBrandWord,
  ctaBrandMark,
  ctaTagline,
  ctaHref,
  showCtaCard,
}: ProcessSplitProps) {
  return (
    <section id={processId} className={styles.splitSection}>
      <div className={styles.leftCol}>
        <h3 className={styles.processTitle}>{processTitle}</h3>
        <div className={styles.stepsList}>
          {steps.map((step, idx) => (
            <div key={step.number}>
              <div className={styles.stepRow}>
                <div className={styles.numberSet}>
                  <p className={styles.bodyCopy}>{step.number}</p>
                </div>
                <div className={styles.stepBody}>
                  <p className={`${styles.bodyCopy} ${styles.bodyBold}`}>{step.title}</p>
                  <p className={styles.bodyCopy}>{step.description}</p>
                </div>
              </div>
              {idx < steps.length - 1 && <div className={styles.divider} />}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.imageCol}>
        {imageSrc && <img src={imageSrc} alt={imageAlt} loading="lazy" className={styles.bgImg} />}
        {showCtaCard && (
          <a href={ctaHref} className={styles.ctaBox}>
            <div className={styles.ctaTop}>
              <div>
                <p className={styles.ctaLabel}>{ctaLabel}</p>
                <div className={styles.ctaBrandRow}>
                  <p className={styles.ctaBrand}>{ctaBrandWord}</p>
                  {ctaBrandMark && <span className={styles.ctaTrademark}>{ctaBrandMark}</span>}
                </div>
              </div>
              <span className={styles.arrowContain}>
                <ProcessArrow className={`${styles.arrow} ${styles.arrowFirst}`} />
                <ProcessArrow className={`${styles.arrow} ${styles.arrowSecond}`} />
              </span>
            </div>
            <div className={styles.ctaFoot}>
              <h4 className={styles.ctaTagline}>{ctaTagline}</h4>
            </div>
          </a>
        )}
      </div>
    </section>
  );
}
