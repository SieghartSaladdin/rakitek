"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./rates.module.css";

export interface FhouseRateMetric {
  whole: string;
  startDecimals: number;
  endDecimals: number;
  suffix?: string;
  label: string;
}

interface RateCalloutProps {
  introTitle: string;
  introBody: string;
  rates: [FhouseRateMetric, FhouseRateMetric];
}

function AnimatedDecimal({ start, end }: { start: number; end: number }) {
  const [value, setValue] = useState(end);
  const elRef = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const node = elRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || animatedRef.current) return;
        animatedRef.current = true;
        const duration = 900;
        const t0 = performance.now();
        const step = (now: number) => {
          const p = Math.min((now - t0) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setValue(Math.round(start + (end - start) * eased));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.25 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [start, end]);

  return (
    <div ref={elRef} className={styles.rateNumber}>
      {String(value).padStart(2, "0")}
    </div>
  );
}

export function RateCallout({ introTitle, introBody, rates }: RateCalloutProps) {
  const [first, second] = rates;
  return (
    <div className={styles.ratesGrid}>
      <div className={styles.ratesCol}>
        <div className={styles.ratesIntro}>
          <h3 className={styles.ratesTitle}>{introTitle}</h3>
          <p className={styles.ratesBody}>{introBody}</p>
        </div>
        <div className={styles.rateStat}>
          <div className={styles.rateTop}>
            <div className={styles.rateNumber}>{first.whole}</div>
            <AnimatedDecimal start={first.startDecimals} end={first.endDecimals} />
            <div className={styles.ratePercent}>{first.suffix ?? "%"}</div>
          </div>
          <p className={styles.rateLabel}>{first.label}</p>
        </div>
      </div>

      <div className={styles.rateStat}>
        <div className={styles.rateTop}>
          <div className={styles.rateNumber}>{second.whole}</div>
          <AnimatedDecimal start={second.startDecimals} end={second.endDecimals} />
          <div className={styles.ratePercent}>{second.suffix ?? "%"}</div>
        </div>
        <p className={styles.rateLabel}>{second.label}</p>
      </div>
    </div>
  );
}
