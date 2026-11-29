"use client";

import React, { useState } from "react";
import { EraCircleButton } from "@registry/ui/era-circle-button/component";
import { EraRollingLink } from "@registry/ui/era-rolling-link/component";
import styles from "./styles.module.css";
import pinStyles from "./pins.module.css";

export interface EraHeroPin {
  id: string;
  title: string;
  description: string;
  top: string;
  left: string;
  alignLeft?: boolean;
}

export interface EraHeroProps {
  id?: string;
  titleLines?: [string, string];
  scriptLocation?: string;
  subtitleLeft?: string;
  subtitleRight?: string;
  dayTabLabel?: string;
  nightTabLabel?: string;
  dayImage?: string;
  dayImageAlt?: string;
  nightImage?: string;
  nightImageAlt?: string;
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  showModeTabs?: boolean;
  showHotspots?: boolean;
  showCta?: boolean;
  pins?: EraHeroPin[];
  className?: string;
}

const DEFAULT_PINS: EraHeroPin[] = [
  {
    id: "stone-craft",
    title: "Crafted to Endure",
    description:
      "Natural limestone facades chosen for timeless character, weather resilience, and effortless longevity by the coast.",
    top: "62.5%",
    left: "57.5%",
  },
  {
    id: "natural-light",
    title: "Light & Flow",
    description:
      "Expansive terraces, rooftop solariums, and tall openings bring daylight deep into every living space.",
    top: "58.3%",
    left: "26.9%",
  },
  {
    id: "private-sanctuary",
    title: "Private Sanctuary",
    description:
      "Landscaped garden paths connect each residence directly, creating the calm feel of private coastal homes.",
    top: "73.2%",
    left: "76.6%",
    alignLeft: true,
  },
];

export function EraHero({
  id,
  titleLines = ["Solara", "Residence"],
  scriptLocation = "Sardinia",
  subtitleLeft = "A place",
  subtitleRight = "to return to",
  dayTabLabel = "by day",
  nightTabLabel = "by night",
  dayImage = "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1800&q=80&auto=format&fit=crop",
  dayImageAlt = "Mediterranean coastal residence in warm daylight",
  nightImage = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1800&q=80&auto=format&fit=crop",
  nightImageAlt = "Mediterranean coastal residence illuminated at dusk",
  ctaLabel = "View available residences",
  ctaHref = "#residences",
  onCtaClick,
  showModeTabs = true,
  showHotspots = true,
  showCta = true,
  pins = DEFAULT_PINS,
  className = "",
}: EraHeroProps) {
  const [mode, setMode] = useState<"day" | "night">("day");
  const [activePinId, setActivePinId] = useState<string | null>(null);

  return (
    <section id={id} className={`${styles.section} ${className}`.trim()}>
      <div className={styles.container}>
        <div className={styles.heroWrap}>
          <div className={styles.heroStage}>
            <div className={styles.gap48} />
            <div className={styles.gapMobTop} />

            <div className={styles.grid}>
              <div className={styles.heroLogo}>
                <h1 className={styles.h1}>
                  {titleLines[0]}
                  <br />
                  {titleLines[1]}
                </h1>
                {scriptLocation && (
                  <div className={styles.scriptAccent}>
                    <h2 className={styles.scriptText}>{scriptLocation}</h2>
                  </div>
                )}
              </div>
            </div>

            <div className={styles.gap48} />

            <div className={styles.grid}>
              <h3 className={styles.heroTitle}>
                <span className={styles.alignLeft}>{subtitleLeft}</span>
                {showModeTabs && (
                  <div className={styles.tabs}>
                    <EraRollingLink
                      href="#day-view"
                      label={dayTabLabel}
                      textSize="l2"
                      tone="on-color"
                      tabMode
                      isActive={mode === "day"}
                      onClick={() => setMode("day")}
                    />
                    <div
                      className={`${styles.tabsDivider} ${mode === "night" ? styles.tabsDividerNight : ""}`}
                      aria-hidden="true"
                    />
                    <EraRollingLink
                      href="#night-view"
                      label={nightTabLabel}
                      textSize="l2"
                      tone="on-color"
                      tabMode
                      isActive={mode === "night"}
                      onClick={() => setMode("night")}
                    />
                  </div>
                )}
                <span className={styles.alignRight}>{subtitleRight}</span>
              </h3>
            </div>
          </div>

          <div className={styles.bgLayer}>
            <div className={styles.bgMaster}>
              {showHotspots && pins.length > 0 && (
                <div className={pinStyles.pinsLayer}>
                  {pins.map((pin) => {
                    const isActive = activePinId === pin.id;
                    return (
                      <div
                        key={pin.id}
                        className={pinStyles.pinItem}
                        style={{ top: pin.top, left: pin.left }}
                        onMouseEnter={() => setActivePinId(pin.id)}
                        onMouseLeave={() => setActivePinId((prev) => (prev === pin.id ? null : prev))}
                      >
                        <button
                          type="button"
                          aria-label={pin.title}
                          aria-expanded={isActive}
                          className={`${pinStyles.pinBtn} ${isActive ? pinStyles.pinBtnActive : ""}`}
                          onClick={() => setActivePinId((prev) => (prev === pin.id ? null : pin.id))}
                        >
                          <span className={pinStyles.pinDot}>
                            <svg className={pinStyles.pinPlus} viewBox="0 0 16 16" fill="none" aria-hidden="true">
                              <path
                                d="M8 2.67C8.37 2.67 8.67 2.97 8.67 3.33V7.33H12.67C13.04 7.33 13.33 7.63 13.33 8C13.33 8.37 13.04 8.67 12.67 8.67H8.67V12.67C8.67 13.04 8.37 13.33 8 13.33C7.63 13.33 7.33 13.04 7.33 12.67V8.67H3.33C2.97 8.67 2.67 8.37 2.67 8C2.67 7.63 2.97 7.33 3.33 7.33H7.33V3.33C7.33 2.97 7.63 2.67 8 2.67Z"
                                fill="currentColor"
                              />
                            </svg>
                          </span>
                        </button>
                        {isActive && (
                          <div className={`${pinStyles.pinCard} ${pin.alignLeft ? pinStyles.pinCardLeft : ""}`}>
                            <div className={pinStyles.pinCardTitle}>{pin.title}</div>
                            <p className={pinStyles.pinCardBody}>{pin.description}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              <div className={styles.bgImgBox} style={{ opacity: mode === "day" ? 1 : 0, zIndex: mode === "day" ? 1 : 0 }}>
                {dayImage ? <img src={dayImage} alt={dayImageAlt} className={styles.bgImg} /> : <div className={styles.bgFallback} />}
              </div>
              <div className={styles.bgImgBox} style={{ opacity: mode === "night" ? 1 : 0, zIndex: mode === "night" ? 1 : 0 }}>
                {nightImage ? <img src={nightImage} alt={nightImageAlt} className={styles.bgImg} /> : <div className={styles.bgFallback} />}
              </div>

              <div className={styles.gradTop} aria-hidden="true" />
              <div className={styles.gradBot} aria-hidden="true" />
            </div>

            {showCta && (
              <div className={styles.bottomCta}>
                <div className={styles.ctaWrap}>
                  <EraCircleButton
                    label={ctaLabel}
                    href={ctaHref}
                    tone="on-color"
                    onClick={onCtaClick}
                  />
                </div>
                <div className={styles.gap32} />
                <div className={styles.gap48} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
