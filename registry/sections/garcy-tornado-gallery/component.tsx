"use client";

import { useEffect, useRef, useState } from "react";
import { GarcyContinueArrow } from "@registry/ui/garcy-continue-arrow/component";
import { GarcyPixelHeadline, type GarcyHeadlineLine } from "@registry/ui/garcy-pixel-headline/component";
import { runTornado } from "./tornado";
import styles from "./styles.module.css";

export interface GarcyTornadoImage {
  src: string;
  alt?: string;
}

export interface GarcyTornadoGalleryProps {
  id?: string;
  layout?: "standalone" | "scene";
  images: GarcyTornadoImage[];
  headline: GarcyHeadlineLine[];
  headlineInsertWidth?: number;
  /** Accessible scene label. */
  ariaLabel?: string;
  helpText?: string;
  hint?: string;
  showHint?: boolean;
  continueLabel?: string;
  showContinue?: boolean;
  /** Time after the headline starts before the continue arrow unlocks. */
  continueDelayMs?: number;
  onContinue?: () => void;
  /** Start when the section scrolls into view, or right away. */
  start?: "visible" | "mount";
}

export function GarcyTornadoGallery({
  id,
  layout = "standalone",
  images,
  headline,
  headlineInsertWidth = 34,
  ariaLabel = "Project gallery",
  helpText = "Drag to rotate and move the gallery. Use arrow keys to explore and Home to reset the view.",
  hint = "Drag to explore · Scroll to continue",
  showHint = true,
  continueLabel = "Continue",
  showContinue = true,
  continueDelayMs = 4300,
  onContinue,
  start = "visible",
}: GarcyTornadoGalleryProps) {
  const sceneRef = useRef<HTMLElement | null>(null);
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(start === "mount");
  const [explored, setExplored] = useState(false);
  const [formed, setFormed] = useState(false);

  useEffect(() => {
    if (active || !sceneRef.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setActive(true);
        observer.disconnect();
      }
    });
    observer.observe(sceneRef.current);
    return () => observer.disconnect();
  }, [active]);

  useEffect(() => {
    const scene = sceneRef.current;
    const gallery = galleryRef.current;
    if (!active || !scene || !gallery) return;
    const dispose = runTornado(scene, gallery, () => setExplored(true));
    const timer = window.setTimeout(() => setFormed(true), 1300 + continueDelayMs);
    return () => {
      dispose();
      window.clearTimeout(timer);
    };
  }, [active, images, continueDelayMs]);

  const helpId = id ? `${id}-help` : undefined;
  return (
    <section
      ref={sceneRef}
      id={id}
      className={[styles.scene, styles[layout], active ? styles.active : "", explored ? styles.explored : ""].filter(Boolean).join(" ")}
      aria-label={ariaLabel}
      aria-describedby={helpId}
      tabIndex={0}
    >
      <p id={helpId} className={styles.srOnly}>
        {helpText}
      </p>
      {showHint && (
        <p className={styles.hint} aria-hidden="true">
          {hint}
        </p>
      )}
      {showContinue && (
        <div className={styles.continue}>
          <GarcyContinueArrow ready={formed} ariaLabel={continueLabel} onClick={onContinue} />
        </div>
      )}
      <div className={styles.tornado} aria-hidden="true">
        <div ref={galleryRef} className={styles.cards}>
          {images.map((image, i) => (
            <div className={styles.card} key={`${image.src}-${i}`}>
              <img src={image.src} alt={image.alt ?? ""} decoding="async" draggable={false} />
            </div>
          ))}
        </div>
      </div>
      <div className={styles.title}>
        {active && <GarcyPixelHeadline lines={headline} insertWidth={headlineInsertWidth} reveal="mount" delayMs={1300} />}
      </div>
    </section>
  );
}

export default GarcyTornadoGallery;
