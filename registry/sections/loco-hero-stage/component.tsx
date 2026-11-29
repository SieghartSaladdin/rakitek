"use client";

import { useEffect, useRef } from "react";
import { LocoShuffleText } from "@registry/ui/loco-shuffle-text/component";
import styles from "./styles.module.css";

export interface LocoHeroStageProps {
  id?: string;
  titleLine1?: string;
  titleLine2?: string;
  videoUrl?: string;
  posterUrl?: string;
  backgroundImage?: string;
  backgroundAlt?: string;
  showLeadingStamp?: boolean;
  stampLeftText?: string;
  stampTopRightText?: string;
  stampBottomRightText?: string;
  showTrailingStamp?: boolean;
  trailingCode?: string;
}

export function LocoHeroStage({
  id,
  titleLine1 = "Meridian®",
  titleLine2 = "Digital-first Design Agency",
  videoUrl,
  posterUrl,
  backgroundImage,
  backgroundAlt = "",
  showLeadingStamp = true,
  stampLeftText = "OPS",
  stampTopRightText = "DES",
  stampBottomRightText = "DEV",
  showTrailingStamp = true,
  trailingCode = "STD",
}: LocoHeroStageProps) {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    let rafId = 0;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, 0.5 + (window.scrollY / Math.max(rect.height, 1)) * 0.5));
      el.style.setProperty("--progress", progress.toFixed(4));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section id={id} ref={heroRef} className={styles.hero} data-loco-hero>
      <div className={styles.content}>
        <h1 className={styles.heading}>
          {showLeadingStamp && (
            <span aria-hidden="true" className={styles.stampBox}>
              <svg
                className={styles.stampBoxSvg}
                viewBox="0 0 112 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="1" y="1" width="110" height="46" />
                <line x1="50" y1="1" x2="50" y2="47" />
                <line x1="50" y1="24" x2="111" y2="24" />
                <text
                  x="25.5"
                  y="30"
                  textAnchor="middle"
                  fill="currentColor"
                  stroke="none"
                  fontSize="16"
                  fontWeight="600"
                  fontFamily="sans-serif"
                >
                  {stampLeftText}
                </text>
                <text
                  x="80.5"
                  y="18"
                  textAnchor="middle"
                  fill="currentColor"
                  stroke="none"
                  fontSize="14"
                  fontWeight="600"
                  fontFamily="sans-serif"
                >
                  {stampTopRightText}
                </text>
                <text
                  x="80.5"
                  y="41"
                  textAnchor="middle"
                  fill="currentColor"
                  stroke="none"
                  fontSize="14"
                  fontWeight="600"
                  fontFamily="sans-serif"
                >
                  {stampBottomRightText}
                </text>
              </svg>
            </span>
          )}
          <LocoShuffleText text={titleLine1} />
          <br />
          <LocoShuffleText text={titleLine2} />
          {showTrailingStamp && (
            <span aria-hidden="true" className={styles.stampTrail}>
              <svg
                className={styles.stampStar}
                viewBox="0 0 36 36"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M18 3v30M3 18h30M7.4 7.4l21.2 21.2M28.6 7.4L7.4 28.6" />
              </svg>
              <span className={styles.stampTag}>{trailingCode}</span>
            </span>
          )}
        </h1>
      </div>

      <div className={styles.background}>
        <div className={styles.videoWrap}>
          {videoUrl ? (
            <video
              className={styles.media}
              autoPlay
              playsInline
              muted
              loop
              poster={posterUrl}
            >
              <source src={videoUrl} type="video/mp4" />
            </video>
          ) : backgroundImage || posterUrl ? (
            <img
              className={styles.media}
              src={backgroundImage ?? posterUrl}
              alt={backgroundAlt}
            />
          ) : (
            <div className={styles.fallbackBackdrop} />
          )}
        </div>
      </div>
    </section>
  );
}
