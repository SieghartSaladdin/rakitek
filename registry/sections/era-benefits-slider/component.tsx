"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { EraSliderPagination } from "@registry/ui/era-slider-pagination/component";
import styles from "./styles.module.css";

export interface EraBenefitSlide {
  id: string;
  title: string;
  description: string;
  caption?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface EraBenefitsSliderProps {
  id?: string;
  slides?: EraBenefitSlide[];
  autoAdvanceMs?: number;
  showPagination?: boolean;
  showCaption?: boolean;
  prevAriaLabel?: string;
  nextAriaLabel?: string;
  className?: string;
}

const DEFAULT_SLIDES: EraBenefitSlide[] = [
  {
    id: "coastal-setting",
    title: "Real-Life Location",
    description:
      "Positioned between sunlit sandy beaches, championship golf fairways, and established wellness clubs, offering a rare balance of quiet seclusion and direct access to Mediterranean living.",
    caption: "Designed as a community, not a complex",
    imageSrc: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80&auto=format&fit=crop",
    imageAlt: "Sunlit coastal villa overlooking private gardens",
  },
  {
    id: "built-to-last",
    title: "Built to stay",
    description:
      "Drawing on timeless coastal architecture, the residences pair natural limestone, warm timber, and mature gardens crafted to mature gracefully over decades.",
    caption: "Designed as a community, not a complex",
    imageSrc: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80&auto=format&fit=crop",
    imageAlt: "Modern limestone terrace opening to garden",
  },
  {
    id: "boutique-scale",
    title: "Boutique concept",
    description:
      "A low-density gated enclave of 25 residences arranged around landscaped walking paths, daylight, and tranquil everyday wellbeing.",
    caption: "Designed as a community, not a complex",
    imageSrc: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&q=80&auto=format&fit=crop",
    imageAlt: "Boutique Mediterranean pool courtyard",
  },
];

export function EraBenefitsSlider({
  id,
  slides = DEFAULT_SLIDES,
  autoAdvanceMs = 6000,
  showPagination = true,
  showCaption = true,
  prevAriaLabel = "Previous slide",
  nextAriaLabel = "Next slide",
  className = "",
}: EraBenefitsSliderProps) {
  const safeSlides = slides.length > 0 ? slides : DEFAULT_SLIDES;
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const startRef = useRef<number>(Date.now());

  const goTo = useCallback(
    (index: number) => {
      const nextIdx = ((index % safeSlides.length) + safeSlides.length) % safeSlides.length;
      setCurrent(nextIdx);
      setProgress(0);
      startRef.current = Date.now();
    },
    [safeSlides.length],
  );

  useEffect(() => {
    if (safeSlides.length <= 1 || autoAdvanceMs <= 0) return;
    startRef.current = Date.now();
    const timer = window.setInterval(() => {
      const elapsed = Date.now() - startRef.current;
      if (elapsed >= autoAdvanceMs) {
        setCurrent((prev) => (prev + 1) % safeSlides.length);
        setProgress(0);
        startRef.current = Date.now();
      } else {
        setProgress((elapsed / autoAdvanceMs) * 100);
      }
    }, 80);
    return () => window.clearInterval(timer);
  }, [safeSlides.length, autoAdvanceMs, current]);

  const activeSlide = safeSlides[current] ?? safeSlides[0];

  return (
    <section id={id} className={`${styles.section} ${className}`.trim()}>
      <div className={styles.container}>
        <div className={styles.stage}>
          <div className={styles.gridFill}>
            <div className={styles.cmsWrap}>
              {showPagination && (
                <div className={styles.pagOverlay}>
                  <div className={styles.gap48} />
                  <div className={styles.gap16} />
                  <div className={styles.pagSpacerImg} aria-hidden="true" />
                  <div className={styles.gap16} />
                  <EraSliderPagination
                    current={current}
                    total={safeSlides.length}
                    progress={progress}
                    prevAriaLabel={prevAriaLabel}
                    nextAriaLabel={nextAriaLabel}
                    tone="on-light"
                    onPrev={() => goTo(current - 1)}
                    onNext={() => goTo(current + 1)}
                  />
                </div>
              )}

              <div className={styles.slidesList}>
                <div className={styles.slide}>
                  <div className={styles.slideTop}>
                    <div className={styles.gap48Desk} />
                    <div className={styles.gapMobTop} />
                    <h3 className={styles.titleDesk}>{activeSlide.title}</h3>
                    <div className={styles.titleMob}>{activeSlide.title}</div>
                    <div className={styles.gap48} />
                  </div>

                  <div className={styles.slideCenter}>
                    <div className={styles.gap16} />
                    <div className={styles.slideImg}>
                      {activeSlide.imageSrc && (
                        <img
                          src={activeSlide.imageSrc}
                          alt={activeSlide.imageAlt ?? activeSlide.title}
                          className={styles.img}
                        />
                      )}
                    </div>
                    <div className={styles.gap16} />
                  </div>

                  <div className={styles.slideBottom}>
                    <div className={styles.gap48} />
                    <div className={styles.grid8}>
                      <div className={styles.descCol}>
                        <p className={styles.descText}>{activeSlide.description}</p>
                      </div>
                    </div>
                    {showCaption && activeSlide.caption && (
                      <>
                        <div className={styles.gap48} />
                        <div className={styles.grid8}>
                          <div className={styles.capCol}>
                            <p className={styles.capText}>{activeSlide.caption}</p>
                          </div>
                        </div>
                      </>
                    )}
                    <div className={styles.gap48} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
