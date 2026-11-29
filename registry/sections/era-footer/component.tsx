"use client";

import React from "react";
import { EraRollingLink } from "@registry/ui/era-rolling-link/component";
import styles from "./styles.module.css";

export interface EraFooterLink {
  label: string;
  href: string;
}

export interface EraFooterProps {
  id?: string;
  toTopLabel?: string;
  toTopHref?: string;
  showToTop?: boolean;
  phoneDisplay?: string;
  phoneHref?: string;
  officeLabel?: string;
  officeAddress?: string;
  officeMapHref?: string;
  showOffice?: boolean;
  brandName?: string;
  copyrightText?: string;
  legalLinks?: EraFooterLink[];
  creditPrefix?: string;
  creditName?: string;
  creditHref?: string;
  showCredit?: boolean;
  onToTopClick?: () => void;
  className?: string;
}

const DEFAULT_LEGAL: EraFooterLink[] = [
  { label: "Privacy policy", href: "#privacy" },
  { label: "Cookies policy", href: "#cookies" },
  { label: "Legal notice", href: "#legal" },
];

export function EraFooter({
  id,
  toTopLabel = "To top",
  toTopHref = "#hero",
  showToTop = true,
  phoneDisplay = "+34 951 004 280",
  phoneHref = "tel:+34951004280",
  officeLabel = "Sales office",
  officeAddress = "Paseo Maritimo 14, Coastal Bay",
  officeMapHref = "#contact",
  showOffice = true,
  brandName = "Solara Residences.",
  copyrightText = "©2026 All rights reserved",
  legalLinks = DEFAULT_LEGAL,
  creditPrefix = "Crafted by",
  creditName = "Atelier Solara",
  creditHref = "#studio",
  showCredit = true,
  onToTopClick,
  className = "",
}: EraFooterProps) {
  const handleToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onToTopClick) {
      e.preventDefault();
      onToTopClick();
    }
  };

  return (
    <footer id={id} className={`${styles.section} ${className}`.trim()}>
      <div className={styles.container}>
        <div className={styles.wrap}>
          {showToTop && (
            <a href={toTopHref} className={styles.toTop} onClick={handleToTop}>
              <span className={styles.toTopText}>{toTopLabel}</span>
              <span className={styles.toTopArrow} aria-hidden="true">
                <svg width="100%" height="100%" viewBox="0 0 48 12" fill="none">
                  <path
                    d="M40.63 9C40.9 8.45 41.15 7.97 41.39 7.56C41.65 7.15 41.91 6.81 42.15 6.54L3 6.54L3 5.46L42.15 5.46C41.91 5.17 41.65 4.82 41.39 4.41C41.15 4 40.9 3.53 40.63 3L41.55 3C42.65 4.25 43.8 5.17 45 5.77L45 6.23C43.8 6.81 42.65 7.74 41.55 9L40.63 9Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
            </a>
          )}

          <div className={styles.stage}>
            <div className={styles.topSpacer} />

            <div>
              <div className={styles.grid}>
                <div className={styles.contactCol}>
                  <div className={styles.crest} aria-hidden="true">
                    <svg width="100%" height="100%" viewBox="0 0 40 40" fill="none">
                      <path d="M6.56 9.12C4.82 7.39 4.69 4.69 4.69 4.69C4.69 4.69 7.38 4.82 9.12 6.56C10.86 8.3 10.99 10.99 10.99 10.99C10.99 10.99 8.29 10.86 6.56 9.12Z" fill="currentColor" />
                      <path d="M20 0L16.16 8.12C15.59 9.31 15.59 10.69 16.16 11.88L18.5 16.83C17.77 17.18 17.19 17.78 16.85 18.51L11.88 16.16C10.69 15.59 9.31 15.59 8.12 16.16L0 20V19.18C0 18.35 0.42 17.58 1.12 17.14L7.64 13C9.08 12.08 10.92 12.08 12.36 13L14.11 14.11L13 12.36C12.08 10.92 12.08 9.08 13 7.64L17.14 1.12C17.58 0.42 18.35 0 19.18 0H20Z" fill="currentColor" />
                      <path d="M33.44 30.88C35.18 32.61 35.31 35.31 35.31 35.31C35.31 35.31 32.62 35.18 30.88 33.44C29.14 31.7 29.01 29.01 29.01 29.01C29.01 29.01 31.71 29.14 33.44 30.88Z" fill="currentColor" />
                      <path d="M20 40L23.84 31.88C24.41 30.69 24.41 29.31 23.84 28.12L21.5 23.17C22.23 22.82 22.81 22.22 23.15 21.49L28.12 23.84C29.31 24.41 30.69 24.41 31.88 23.84L40 20V20.82C40 21.65 39.58 22.42 38.88 22.86L32.36 27C30.92 27.92 29.08 27.92 27.64 27L25.89 25.89L27 27.64C27.92 29.08 27.92 30.92 27 32.36L22.86 38.88C22.42 39.58 21.65 40 20.82 40H20Z" fill="currentColor" />
                      <path d="M30.88 6.56C32.61 4.82 35.31 4.69 35.31 4.69C35.31 4.69 35.18 7.38 33.44 9.12C31.7 10.86 29.01 10.99 29.01 10.99C29.01 10.99 29.14 8.29 30.88 6.56Z" fill="currentColor" />
                      <path d="M40 20L31.88 16.16C30.69 15.59 29.31 15.59 28.12 16.16L23.17 18.5C22.82 17.77 22.22 17.19 21.49 16.85L23.84 11.88C24.41 10.69 24.41 9.31 23.84 8.12L20 0H20.82C21.65 0 22.42 0.42 22.86 1.12L27 7.64C27.92 9.08 27.92 10.92 27 12.36L25.89 14.11L27.64 13C29.08 12.08 30.92 12.08 32.36 13L38.88 17.14C39.58 17.58 40 18.35 40 19.18V20Z" fill="currentColor" />
                      <path d="M9.12 33.44C7.39 35.18 4.69 35.31 4.69 35.31C4.69 35.31 4.82 32.62 6.56 30.88C8.3 29.14 10.99 29.01 10.99 29.01C10.99 29.01 10.86 31.71 9.12 33.44Z" fill="currentColor" />
                      <path d="M0 20L8.12 23.84C9.31 24.41 10.69 24.41 11.88 23.84L16.83 21.5C17.18 22.23 17.78 22.81 18.51 23.15L16.16 28.12C15.59 29.31 15.59 30.69 16.16 31.88L20 40H19.18C18.35 40 17.58 39.58 17.14 38.88L13 32.36C12.08 30.92 12.08 29.08 13 27.64L14.11 25.89L12.36 27C10.92 27.92 9.08 27.92 7.64 27L1.12 22.86C0.42 22.42 0 21.65 0 20.82V20Z" fill="currentColor" />
                    </svg>
                  </div>
                  <div className={styles.gap32} />
                  <a href={phoneHref} className={styles.phoneLink}>
                    {phoneDisplay}
                  </a>
                  <div className={styles.gap48} />
                </div>

                {showOffice && (
                  <div className={styles.addressCol}>
                    <h3 className={styles.labelReg}>{officeLabel}</h3>
                    <div className={styles.gap4} />
                    <EraRollingLink
                      href={officeMapHref}
                      label={officeAddress}
                      textSize="l1"
                      tone="on-dark"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className={styles.bottom}>
              <div className={styles.grid}>
                <div className={styles.infoCol}>
                  <div className={styles.labelBold}>{brandName}</div>
                  <div className={styles.labelReg}>{copyrightText}</div>
                  {legalLinks.length > 0 && (
                    <>
                      <div className={styles.gap12} />
                      <div className={styles.legalList}>
                        {legalLinks.map((item, idx) => (
                          <div key={item.label} className={styles.legalItem}>
                            <EraRollingLink
                              href={item.href}
                              label={item.label}
                              textSize="l1"
                              tone="on-dark"
                            />
                            {idx < legalLinks.length - 1 && (
                              <span className={styles.labelBold}>,</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {showCredit && (
                  <div className={styles.creditsCol}>
                    <div className={styles.creditBadge} aria-hidden="true">
                      <svg width="24" height="18" viewBox="0 0 24 18" fill="none">
                        <rect x="1" y="1" width="22" height="16" stroke="currentColor" strokeWidth="1.2" />
                        <circle cx="12" cy="9" r="3.5" stroke="currentColor" strokeWidth="1.2" />
                      </svg>
                    </div>
                    <div className={styles.gap12} />
                    <div className={styles.labelReg}>{creditPrefix}</div>
                    <EraRollingLink
                      href={creditHref}
                      label={creditName}
                      textSize="l1"
                      tone="on-dark"
                    />
                  </div>
                )}
              </div>
              <div className={styles.gap48} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
