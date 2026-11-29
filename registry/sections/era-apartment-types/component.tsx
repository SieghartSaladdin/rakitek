"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { EraPillButton } from "@registry/ui/era-pill-button/component";
import { EraSliderPagination } from "@registry/ui/era-slider-pagination/component";
import styles from "./styles.module.css";

export interface EraResidenceSpec {
  label: string;
  value: string;
}

export interface EraResidenceTypeSlide {
  id: string;
  title: string;
  specs: EraResidenceSpec[];
  description: string;
  ctaLabel: string;
  href: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface EraApartmentTypesProps {
  id?: string;
  slides?: EraResidenceTypeSlide[];
  autoAdvanceMs?: number;
  showSpecs?: boolean;
  showCta?: boolean;
  showPagination?: boolean;
  prevAriaLabel?: string;
  nextAriaLabel?: string;
  onSlideAction?: (slide: EraResidenceTypeSlide) => void;
  className?: string;
}

const DEFAULT_SLIDES: EraResidenceTypeSlide[] = [
  {
    id: "garden-basement",
    title: "Ground floor + basement",
    specs: [
      { label: "Bedrooms", value: "3" },
      { label: "Area up to", value: "178 - 202 m2" },
    ],
    description: "Private lower level, direct terrace access, and sunlit garden outlook.",
    ctaLabel: "Explore Ground + basement",
    href: "#residences",
    imageSrc: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Ground floor and basement coastal residence",
  },
  {
    id: "garden-level",
    title: "Ground Floor",
    specs: [
      { label: "Bedrooms", value: "2" },
      { label: "Area up to", value: "97 - 104 m2" },
    ],
    description: "Step directly onto a sheltered terrace and manicured Mediterranean gardens.",
    ctaLabel: "Explore Ground floor",
    href: "#residences",
    imageSrc: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Ground floor garden terrace suite",
  },
  {
    id: "penthouse-duplex",
    title: "Penthouse duplex",
    specs: [
      { label: "Bedrooms", value: "2-3" },
      { label: "Area up to", value: "124 - 243 m2" },
    ],
    description: "Two elevated levels crowned by panoramic horizon views and a private rooftop solarium.",
    ctaLabel: "Explore Penthouses",
    href: "#residences",
    imageSrc: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Penthouse duplex rooftop solarium",
  },
];

export function EraApartmentTypes({
  id,
  slides = DEFAULT_SLIDES,
  autoAdvanceMs = 6000,
  showSpecs = true,
  showCta = true,
  showPagination = true,
  prevAriaLabel = "Previous residence type",
  nextAriaLabel = "Next residence type",
  onSlideAction,
  className = "",
}: EraApartmentTypesProps) {
  const safeSlides = slides.length > 0 ? slides : DEFAULT_SLIDES;
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const startRef = useRef<number>(Date.now());

  const goTo = useCallback(
    (index: number) => {
      setCurrent(((index % safeSlides.length) + safeSlides.length) % safeSlides.length);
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

  const active = safeSlides[current] ?? safeSlides[0];

  return (
    <section id={id} className={`${styles.section} ${className}`.trim()}>
      <div className={styles.container}>
        <div className={styles.stage}>
          <div className={styles.gapDesk48} />
          <div className={styles.gapMob96} />

          <div className={styles.gridFill}>
            <div className={styles.cmsWrap}>
              <div className={styles.slideOuter}>
                <div className={styles.slide}>
                  <div className={styles.slideTop} />

                  <div className={styles.slideCenter}>
                    <div className={styles.grid8}>
                      {showSpecs && (
                        <div className={styles.dataCol}>
                          <div className={styles.dataList}>
                            {active.specs.map((spec) => (
                              <div key={spec.label}>
                                <h4 className={styles.specLabel}>{spec.label}</h4>
                                <div className={styles.gap8} />
                                <h5 className={styles.specVal}>{spec.value}</h5>
                              </div>
                            ))}
                          </div>
                          <div className={styles.gapMob48} />
                        </div>
                      )}

                      <div className={styles.descCol}>
                        <p className={styles.descText}>{active.description}</p>
                        {showCta && (
                          <>
                            <div className={styles.gap24} />
                            <div className={styles.btnRow}>
                              <EraPillButton
                                label={active.ctaLabel}
                                href={active.href}
                                tone="on-light"
                                onClick={onSlideAction ? () => onSlideAction(active) : undefined}
                              />
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className={styles.slideBottom}>
                    <div className={styles.gapDesk48} />
                    <h3 className={styles.title}>{active.title}</h3>
                    <div className={styles.gapMob32} />
                  </div>

                  <div className={styles.imgWrap}>
                    <div className={styles.imgFrame}>
                      {active.imageSrc && (
                        <img
                          src={active.imageSrc}
                          alt={active.imageAlt ?? active.title}
                          className={styles.img}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {showPagination && (
                <>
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
                </>
              )}
            </div>
          </div>

          <div className={styles.gap48} />
        </div>
      </div>
    </section>
  );
}
