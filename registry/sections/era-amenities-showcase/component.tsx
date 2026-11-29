"use client";

import React, { useEffect, useRef, useState } from "react";
import { EraCircleButton } from "@registry/ui/era-circle-button/component";
import styles from "./styles.module.css";

export interface EraAmenityItem {
  id: string;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface EraAmenitiesShowcaseProps {
  id?: string;
  items?: EraAmenityItem[];
  ctaLabel?: string;
  ctaHref?: string;
  showCta?: boolean;
  onCtaClick?: () => void;
  tablistAriaLabel?: string;
  className?: string;
}

const DEFAULT_ITEMS: EraAmenityItem[] = [
  {
    id: "gated-enclave",
    title: "Gated community",
    description:
      "Instead of corridors, walking paths connect the homes, making the enclave feel closer to private villas",
    imageSrc: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80&auto=format&fit=crop",
    imageAlt: "Landscaped gated Mediterranean community",
  },
  {
    id: "saltwater-pool",
    title: "Swimming Pool",
    description:
      "Saltwater lap pool, children splash basin, cedar sauna, outdoor jacuzzi, and open-air wellness shower framed by olive trees.",
    imageSrc: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=1600&q=80&auto=format&fit=crop",
    imageAlt: "Mediterranean saltwater swimming pool",
  },
  {
    id: "underground-parking",
    title: "Parking area",
    description:
      "Private underground bays with dedicated storage rooms and pre-installation for rapid electric vehicle charging.",
    imageSrc: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1600&q=80&auto=format&fit=crop",
    imageAlt: "Private residence architectural courtyard arrival",
  },
  {
    id: "spa-gym",
    title: "Spa & gym",
    description:
      "Reserved exclusively for residents and invited guests, supporting a slower, restorative rhythm throughout every season.",
    imageSrc: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80&auto=format&fit=crop",
    imageAlt: "Minimalist spa and gym pavilion",
  },
  {
    id: "botanical-gardens",
    title: "Landscaping",
    description:
      "Native bougainvillea, lavender, and stone-terraced greenery soften the facades and bind each residence to the coastal terrain.",
    imageSrc: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&q=80&auto=format&fit=crop",
    imageAlt: "Lush Mediterranean architectural landscaping",
  },
];

export function EraAmenitiesShowcase({
  id,
  items = DEFAULT_ITEMS,
  ctaLabel = "Book a call now",
  ctaHref = "#book-call",
  showCta = true,
  onCtaClick,
  tablistAriaLabel = "Residence amenities",
  className = "",
}: EraAmenitiesShowcaseProps) {
  const safeItems = items.length > 0 ? items : DEFAULT_ITEMS;
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [barStyle, setBarStyle] = useState<{ top: number; height: number }>({ top: 0, height: 40 });

  useEffect(() => {
    const el = tabRefs.current[activeIndex];
    if (el) {
      setBarStyle({ top: el.offsetTop, height: el.offsetHeight });
    }
  }, [activeIndex, safeItems.length]);

  const active = safeItems[activeIndex] ?? safeItems[0];

  return (
    <section id={id} className={`${styles.section} ${className}`.trim()}>
      <div className={styles.container}>
        <div className={styles.stage}>
          <div className={styles.slide}>
            <div className={styles.slideBottom}>
              <div className={styles.grid}>
                <div className={styles.slideTitleCol}>
                  <h3 className={styles.slideTitle}>{active.title}</h3>
                  <div className={styles.gap32} />
                </div>
                <div className={styles.slideDescCol}>
                  <div className={styles.indentBar} aria-hidden="true" />
                  <h4 className={styles.slideDesc}>{active.description}</h4>
                </div>
              </div>
              <div className={styles.gap48} />
            </div>

            <div className={styles.slideImgWrap}>
              {active.imageSrc && (
                <img
                  src={active.imageSrc}
                  alt={active.imageAlt ?? active.title}
                  className={styles.img}
                />
              )}
              <div className={styles.gradTop} aria-hidden="true" />
              <div className={styles.gradBot} aria-hidden="true" />
            </div>
          </div>

          <div className={styles.tabsOverlay}>
            <div className={styles.grid}>
              <div className={styles.tabsCol}>
                <div role="tablist" aria-label={tablistAriaLabel} className={styles.tabsList}>
                  {safeItems.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        ref={(el) => {
                          tabRefs.current[idx] = el;
                        }}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`${styles.tabBtn} ${isActive ? styles.tabBtnActive : ""}`}
                        onClick={() => setActiveIndex(idx)}
                      >
                        <span className={styles.tabText}>{item.title}</span>
                      </button>
                    );
                  })}
                </div>
                <div className={styles.tabsLine} aria-hidden="true">
                  <div
                    className={styles.tabsHighlight}
                    style={{
                      transform: `translateY(${barStyle.top}px)`,
                      height: `${barStyle.height}px`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {showCta && (
            <div className={styles.ctaOverlay}>
              <div className={styles.grid}>
                <div className={styles.ctaCol}>
                  <EraCircleButton
                    label={ctaLabel}
                    href={ctaHref}
                    tone="on-color"
                    onClick={onCtaClick}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
