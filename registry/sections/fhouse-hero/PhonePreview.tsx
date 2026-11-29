"use client";

import styles from "./phone.module.css";

export interface HeroPhoneMetric {
  label: string;
  value: string;
  isBadge?: boolean;
}

export interface PhonePreviewProps {
  address: string;
  location: string;
  valuationLabel: string;
  valuationValue: string;
  priorLabel: string;
  priorValue: string;
  horizonLabel: string;
  horizonValue: string;
  rows: HeroPhoneMetric[];
}

export function PhonePreview({
  address,
  location,
  valuationLabel,
  valuationValue,
  priorLabel,
  priorValue,
  horizonLabel,
  horizonValue,
  rows,
}: PhonePreviewProps) {
  return (
    <div className={styles.phoneFrame} aria-label={`${address} ${valuationLabel} ${valuationValue}`}>
      <div className={styles.phoneNotch} aria-hidden="true" />
      <div className={styles.phoneHeader}>
        <div>
          <p className={styles.phoneAddr}>{address}</p>
          <p className={styles.phoneCity}>{location}</p>
        </div>
      </div>

      <div className={styles.phoneCard}>
        <div style={{ fontSize: "0.58em", opacity: 0.85 }}>{valuationLabel}</div>
        <p className={styles.phoneMetricVal}>{valuationValue}</p>
        <div className={styles.phoneMiniGrid}>
          <div>
            <div style={{ opacity: 0.78 }}>{priorLabel}</div>
            <div style={{ fontWeight: 500 }}>{priorValue}</div>
          </div>
          <div>
            <div style={{ opacity: 0.78 }}>{horizonLabel}</div>
            <div style={{ fontWeight: 500 }}>{horizonValue}</div>
          </div>
        </div>
      </div>

      <div className={styles.phoneRows}>
        {rows.map((row) => (
          <div key={row.label} className={styles.phoneRow}>
            <span style={{ opacity: 0.8 }}>{row.label}</span>
            <span className={row.isBadge ? styles.statusPill : undefined}>{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
