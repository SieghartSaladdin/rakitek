"use client";

import React, { useState } from "react";
import styles from "./styles.module.css";

export interface EraProjectFactItem {
  id: string;
  title: string;
  description: string;
  logoSrc?: string;
  logoAlt?: string;
}

export interface EraProjectFactsProps {
  id?: string;
  eyebrow?: string;
  showEyebrow?: boolean;
  showDivider?: boolean;
  items?: EraProjectFactItem[];
  defaultOpenId?: string | null;
  className?: string;
}

const DEFAULT_ITEMS: EraProjectFactItem[] = [
  {
    id: "developer",
    title: "Developer",
    description: "Helios Coastal Development Group.",
  },
  {
    id: "sales-advisory",
    title: "Sales & Marketing",
    description: "Solara Private Advisory.",
  },
  {
    id: "license",
    title: "License obtained",
    description:
      "All building permits and active municipal construction approvals are in place. Full documentation is open for review, with site visits and progress updates available year-round.",
  },
  {
    id: "timeline",
    title: "2026",
    description:
      "Currently under construction. Phase one residences and landscaped communal gardens are underway, delivering completed turnkey homes on schedule.",
  },
];

export function EraProjectFacts({
  id,
  eyebrow = "A place to live, to return year after year",
  showEyebrow = true,
  showDivider = true,
  items = DEFAULT_ITEMS,
  defaultOpenId = null,
  className = "",
}: EraProjectFactsProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);

  const toggle = (itemId: string) => {
    setOpenId((prev) => (prev === itemId ? null : itemId));
  };

  return (
    <section id={id} className={`${styles.section} ${className}`.trim()}>
      <div className={styles.container}>
        <div className={styles.inner}>
          <div className={styles.gap48} />

          {showEyebrow && eyebrow && (
            <>
              <div className={styles.grid}>
                <div className={styles.eyebrowCol}>
                  <p className={styles.eyebrow}>{eyebrow}</p>
                </div>
              </div>
              <div className={styles.gap48} />
            </>
          )}

          {showDivider && (
            <>
              <div className={styles.divider} aria-hidden="true">
                <div className={styles.lineV} />
              </div>
              <div className={styles.gap64} />
            </>
          )}

          <div className={styles.grid}>
            <div className={styles.listCol}>
              {items.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className={styles.card}>
                    <button
                      type="button"
                      className={styles.trigger}
                      aria-expanded={isOpen}
                      onClick={() => toggle(item.id)}
                    >
                      <span className={styles.triggerTitle}>{item.title}</span>
                      <span
                        className={styles.plusIcon}
                        style={{ transform: isOpen ? "rotate(-45deg)" : "rotate(0deg)" }}
                        aria-hidden="true"
                      >
                        <svg width="100%" height="100%" viewBox="0 0 16 16" fill="none">
                          <path
                            d="M8 2.67C8.37 2.67 8.67 2.97 8.67 3.33V7.33H12.67C13.04 7.33 13.33 7.63 13.33 8C13.33 8.37 13.04 8.67 12.67 8.67H8.67V12.67C8.67 13.04 8.37 13.33 8 13.33C7.63 13.33 7.33 13.04 7.33 12.67V8.67H3.33C2.97 8.67 2.67 8.37 2.67 8C2.67 7.63 2.97 7.33 3.33 7.33H7.33V3.33C7.33 2.97 7.63 2.67 8 2.67Z"
                            fill="currentColor"
                          />
                        </svg>
                      </span>
                    </button>

                    <div
                      className={styles.panel}
                      style={{
                        maxHeight: isOpen ? "42rem" : "0px",
                        opacity: isOpen ? 1 : 0,
                      }}
                    >
                      <div className={styles.gap32} />
                      <div className={styles.grid6}>
                        <div className={styles.panelInner}>
                          {item.logoSrc && (
                            <>
                              <div className={styles.panelLogo}>
                                <img
                                  src={item.logoSrc}
                                  alt={item.logoAlt ?? item.title}
                                  className={styles.panelLogoImg}
                                />
                              </div>
                              <div className={styles.gap32} />
                            </>
                          )}
                          <p className={styles.panelText}>{item.description}</p>
                          <div className={styles.gap32} />
                          <div className={styles.panelDivider} aria-hidden="true">
                            <div className={styles.lineH} />
                          </div>
                          <div className={styles.gap48} />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={styles.gap160} />
        </div>
      </div>
    </section>
  );
}
