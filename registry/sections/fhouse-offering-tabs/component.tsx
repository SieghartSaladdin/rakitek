"use client";

import { useState } from "react";
import { MobileDetailModal } from "./MobileDetailModal";
import styles from "./styles.module.css";

export interface FhouseOfferingMetric {
  label: string;
  value: string;
}

export interface FhouseOfferingTab {
  id: string;
  number: string;
  tabLabelLines: string[];
  headingLines: string[];
  mobileRowTitle: string;
  categoryLines: string[];
  extraNote?: string;
  metrics: FhouseOfferingMetric[];
}

export interface FhouseOfferingTabsProps {
  id?: string;
  titleLines?: [string, string];
  tags?: string[];
  tagSeparator?: string;
  backgroundImage?: string;
  backgroundAlt?: string;
  tabs?: FhouseOfferingTab[];
  tabListAriaLabel?: string;
  closeLabel?: string;
}

const DEFAULT_TABS: FhouseOfferingTab[] = [
  {
    id: "single-family",
    number: "01",
    tabLabelLines: ["Single", "family"],
    headingLines: ["Single", "family"],
    mobileRowTitle: "Single Family",
    categoryLines: ["1-4 Unit /", "Townhomes /", "Condos"],
    metrics: [
      { label: "Loan Amount", value: "$300,000 - $3,500,000" },
      { label: "Max Loan to Value", value: "80% LTV" },
      { label: "Term Length", value: "30 Year Fixed" },
      { label: "Additional", value: "Interest Only Option" },
    ],
  },
  {
    id: "short-term",
    number: "02",
    tabLabelLines: ["Short term", "rentals"],
    headingLines: ["Short", "Term", "Rentals"],
    mobileRowTitle: "Short Term Rentals",
    categoryLines: ["1-4 Unit /", "Townhomes /", "Condos"],
    metrics: [
      { label: "Loan Amount", value: "$300,000 - $3,500,000" },
      { label: "Max Loan to Value", value: "75% LTV" },
      { label: "Term Length", value: "30 Year Fixed" },
      { label: "Additional", value: "Interest Only Option" },
    ],
  },
  {
    id: "multi-family",
    number: "03",
    tabLabelLines: ["Multi", "family"],
    headingLines: ["Multi", "Family"],
    mobileRowTitle: "Multi Family",
    categoryLines: ["5+ Units /", "Mixed Use"],
    metrics: [
      { label: "Loan Amount", value: "$300,000 - $10,000,000" },
      { label: "Max Loan to Value", value: "75% LTV" },
      { label: "Term Length", value: "30 Year Fixed" },
      { label: "Additional", value: "Interest Only Option" },
    ],
  },
  {
    id: "cross-portfolio",
    number: "04",
    tabLabelLines: ["Cross", "Portfolio"],
    headingLines: ["Cross", "Portfolio"],
    mobileRowTitle: "Cross Portfolio",
    categoryLines: ["1-4 Units /", "Townhomes /", "Condos"],
    extraNote: "5-20 Unit Properties Allowed",
    metrics: [
      { label: "Loan Amount", value: "$1,000,000 - $15,000,000" },
      { label: "Max Loan to Value", value: "75% LTV" },
      { label: "Term Length", value: "30 Year Fixed" },
      { label: "Additional", value: "Interest Only Option" },
    ],
  },
];

export function FhouseOfferingTabs({
  id,
  titleLines = ["Rental", "Loans"],
  tags = ["Full Income", "Bank Statements", "DSCR"],
  tagSeparator = "/",
  backgroundImage,
  backgroundAlt = "Architectural residential facade",
  tabs = DEFAULT_TABS,
  tabListAriaLabel = "Offering options",
  closeLabel = "Close",
}: FhouseOfferingTabsProps) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "");
  const [mobileSelected, setMobileSelected] = useState<FhouseOfferingTab | null>(null);
  const activeTab = tabs.find((t) => t.id === activeId) ?? tabs[0];

  return (
    <section id={id} className={styles.section}>
      <div className={styles.container}>
        {backgroundImage && (
          <img src={backgroundImage} alt={backgroundAlt} loading="lazy" className={styles.bgImage} />
        )}

        <div className={styles.titleWrap}>
          <div className={styles.titleWrapper}>
            <div className={styles.titleContain}>
              <div className={styles.heroTitle}>{titleLines[0]}</div>
            </div>
            <div className={`${styles.titleContain} ${styles.titleContainSecond}`}>
              <div className={styles.heroTitle}>{titleLines[1]}</div>
            </div>
          </div>

          <div className={styles.docsFlex}>
            {tags.map((tag, idx) => (
              <div key={tag} className={styles.docsFlex}>
                {idx > 0 && <span className={styles.docText}>{tagSeparator}</span>}
                <p className={styles.docText}>{tag}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.tabWrap}>
          <div className={styles.tabContainer}>
            <div className={styles.tabsFlex}>
              <div className={styles.tabsMenu} role="tablist" aria-label={tabListAriaLabel}>
                {tabs.map((tab) => {
                  const isActive = tab.id === activeTab?.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveId(tab.id)}
                      className={`${styles.tabButton}${isActive ? ` ${styles.tabButtonActive}` : ""}`}
                    >
                      <span className={styles.tabText}>
                        {tab.tabLabelLines.map((line, i) => (
                          <span key={`${line}-${i}`}>
                            {i > 0 && <br />}
                            {line}
                          </span>
                        ))}
                      </span>
                    </button>
                  );
                })}
              </div>

              {activeTab && (
                <div className={styles.tabsContent}>
                  <div className={styles.tabPanel} role="tabpanel">
                    <div className={styles.tabContent}>
                      <div className={styles.tabTitleFlex}>
                        <div className={styles.tabTitleCol}>
                          <h4 className={styles.tabHeading}>
                            {activeTab.headingLines.map((line, i) => (
                              <span key={`${line}-${i}`}>
                                {i > 0 && <br />}
                                {line}
                              </span>
                            ))}
                          </h4>
                        </div>
                        <div className={styles.typeFlex}>
                          <div>
                            <h6 className={styles.typeList}>
                              {activeTab.categoryLines.map((line, i) => (
                                <span key={`${line}-${i}`}>
                                  {i > 0 && <br />}
                                  {line}
                                </span>
                              ))}
                            </h6>
                            {activeTab.extraNote && (
                              <p className={styles.bodyCopy} style={{ marginTop: "0.75em" }}>
                                {activeTab.extraNote}
                              </p>
                            )}
                          </div>
                          <p className={styles.bodyCopy}>{activeTab.number}</p>
                        </div>
                      </div>

                      <div>
                        <div className={styles.offerRow}>
                          {activeTab.metrics.slice(0, 2).map((metric) => (
                            <div key={metric.label} className={styles.offerCell}>
                              <p className={`${styles.bodyCopy} ${styles.bodyBold}`}>{metric.label}</p>
                              <p className={styles.bodyCopy}>{metric.value}</p>
                            </div>
                          ))}
                        </div>
                        <div className={styles.offerRow}>
                          {activeTab.metrics.slice(2, 4).map((metric) => (
                            <div key={metric.label} className={`${styles.offerCell} ${styles.offerCellBottom}`}>
                              <p className={`${styles.bodyCopy} ${styles.bodyBold}`}>{metric.label}</p>
                              <p className={styles.bodyCopy}>{metric.value}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <MobileDetailModal
          tabs={tabs}
          selected={mobileSelected}
          closeLabel={closeLabel}
          onSelect={setMobileSelected}
          onClose={() => setMobileSelected(null)}
        />
      </div>
    </section>
  );
}
