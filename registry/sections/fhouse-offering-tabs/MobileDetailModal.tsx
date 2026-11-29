"use client";

import type { FhouseOfferingTab } from "./component";
import styles from "./mobile.module.css";

interface MobileDetailModalProps {
  tabs: FhouseOfferingTab[];
  selected: FhouseOfferingTab | null;
  closeLabel: string;
  onSelect: (tab: FhouseOfferingTab) => void;
  onClose: () => void;
}

export function MobileDetailModal({
  tabs,
  selected,
  closeLabel,
  onSelect,
  onClose,
}: MobileDetailModalProps) {
  return (
    <>
      <div className={styles.mobileCtaFlex}>
        {tabs.map((tab) => (
          <button key={tab.id} type="button" className={styles.ctaRow} onClick={() => onSelect(tab)}>
            <span className={styles.ctaNumbering}>
              <span className={styles.ctaNum}>{tab.number}</span>
              <span>{tab.mobileRowTitle}</span>
            </span>
          </button>
        ))}
      </div>

      {selected && (
        <div className={styles.modalBackdrop} onClick={onClose}>
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHead}>
              <p className={styles.modalHeading}>
                {selected.headingLines.map((line, i) => (
                  <span key={`${line}-${i}`}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </p>
              <span>{selected.number}</span>
            </div>
            <div className={styles.modalMetrics}>
              {selected.metrics.map((m) => (
                <div key={m.label} className={styles.modalCell}>
                  <div style={{ fontWeight: 700 }}>{m.label}</div>
                  <div>{m.value}</div>
                </div>
              ))}
            </div>
            <button type="button" className={styles.modalCloseBtn} onClick={onClose}>
              {closeLabel}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
