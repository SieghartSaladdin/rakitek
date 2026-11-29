"use client";

import React from "react";
import styles from "./styles.module.css";

export interface EraQuoteBannerProps {
  id?: string;
  quote?: string;
  author?: string;
  role?: string;
  imageSrc?: string;
  imageAlt?: string;
  showQuoteIcon?: boolean;
  showAuthor?: boolean;
  className?: string;
}

export function EraQuoteBanner({
  id,
  quote = "Instead of corridors, walking paths connect the homes, making the enclave feel closer to private villas",
  author = "Architecture Studio",
  role = "Solara Residences",
  imageSrc = "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1600&q=80&auto=format&fit=crop",
  imageAlt = "Architectural courtyard with flowering vines beside a calm swimming pool and palms",
  showQuoteIcon = true,
  showAuthor = true,
  className = "",
}: EraQuoteBannerProps) {
  return (
    <section id={id} className={`${styles.section} ${className}`.trim()}>
      <div className={styles.container}>
        <div className={styles.quoteWrap}>
          <div className={styles.quoteOverlay}>
            <div className={styles.grid}>
              <div className={styles.quoteCol}>
                {showQuoteIcon && (
                  <div className={styles.grid4}>
                    <div className={styles.iconCol}>
                      <div className={styles.iconBox} aria-hidden="true">
                        <svg width="100%" height="100%" viewBox="0 0 48 48" fill="none">
                          <path
                            d="M23.23 30.91C23.23 34.75 20.54 38.21 16.32 38.21C11.33 38.21 5.76 33.98 5.76 22.27C5.76 14.02 9.41 6.14 19.39 6.14C19.97 6.14 23.62 6.34 23.62 7.49C23.62 7.87 23.42 8.64 22.66 8.64C21.89 8.64 20.93 8.26 19.01 8.26C11.9 8.26 8.64 14.4 8.64 20.93C8.64 23.81 9.98 25.54 12.1 25.54C14.02 25.54 14.59 23.81 17.47 23.81C20.74 23.81 23.23 26.88 23.23 30.91ZM43.2 30.91C43.2 34.75 40.51 38.21 36.1 38.21C31.3 38.21 25.54 33.98 25.54 22.27C25.54 14.02 29.38 6.14 39.36 6.14C39.94 6.14 43.58 6.34 43.58 7.49C43.58 7.87 43.39 8.64 42.62 8.64C41.66 8.64 40.7 8.26 38.98 8.26C31.68 8.26 28.61 14.4 28.61 20.93C28.61 23.81 29.95 25.54 32.06 25.54C33.98 25.54 34.56 23.81 37.25 23.81C40.7 23.81 43.2 26.88 43.2 30.91Z"
                            fill="currentColor"
                          />
                        </svg>
                      </div>
                      <div className={styles.gap32} />
                    </div>
                  </div>
                )}

                <div className={styles.indentBar} aria-hidden="true" />
                <blockquote className={styles.quoteText}>{quote}</blockquote>

                {showAuthor && (
                  <>
                    <div className={styles.gap64} />
                    <div className={styles.grid4}>
                      <div className={styles.authorCol}>
                        <div className={styles.authorName}>{author}</div>
                        {role && <div className={styles.authorRole}>{role}</div>}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
            <div className={styles.gap48} />
          </div>

          <div className={styles.bgWrap}>
            {imageSrc && <img src={imageSrc} alt={imageAlt} className={styles.bgImg} />}
            <div className={styles.gradBot} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
