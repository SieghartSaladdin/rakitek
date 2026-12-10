"use client";

import { useCallback, useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { GarcyContinueArrow } from "@registry/ui/garcy-continue-arrow/component";
import { GarcyPixelHeadline, type GarcyHeadlineLine } from "@registry/ui/garcy-pixel-headline/component";
import { runTornado, type TornadoControl } from "./tornado";
import styles from "./styles.module.css";

export interface GarcyTornadoImage {
  src: string;
  alt?: string;
}

/** Lets a host continue the scene from its own gestures. */
export interface GarcyTornadoGalleryHandle {
  /** Same as the continue arrow: fly the cards away, then call onContinue. No-op until the headline has landed. */
  proceed: () => void;
  canProceed: () => boolean;
}

export interface GarcyTornadoGalleryProps {
  ref?: Ref<GarcyTornadoGalleryHandle>;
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
  /** Delay between the cards taking off and the headline reveal. */
  headlineDelayMs?: number;
  /** Continue flies the cards up and off before onContinue. */
  exitAnimation?: boolean;
  /** Coming back from a later scene: start fully formed with the headline settled. */
  resume?: boolean;
  onContinue?: () => void;
  /** Start when the section scrolls into view, or right away. */
  start?: "visible" | "mount";
}

export function GarcyTornadoGallery({
  ref,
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
  headlineDelayMs = 1300,
  exitAnimation = true,
  resume = false,
  onContinue,
  start = "visible",
}: GarcyTornadoGalleryProps) {
  const sceneRef = useRef<HTMLElement | null>(null);
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(start === "mount");
  const [explored, setExplored] = useState(false);
  const [flying, setFlying] = useState(false);
  const [formed, setFormed] = useState(resume);
  const [leaving, setLeaving] = useState(false);
  const controlRef = useRef<TornadoControl | null>(null);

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
    const control = runTornado(scene, gallery, () => setExplored(true), () => setFlying(true), resume);
    controlRef.current = control;
    return () => {
      control.dispose();
      controlRef.current = null;
    };
  }, [active, images, resume]);

  const proceed = useCallback(async () => {
    if (!formed || leaving) return;
    setLeaving(true);
    if (exitAnimation) await controlRef.current?.leave();
    onContinue?.();
  }, [formed, leaving, exitAnimation, onContinue]);
  useImperativeHandle(ref, () => ({ proceed: () => void proceed(), canProceed: () => formed && !leaving }), [proceed, formed, leaving]);

  const helpId = id ? `${id}-help` : undefined;
  return (
    <section
      ref={sceneRef}
      id={id}
      className={[styles.scene, styles[layout], flying ? styles.active : "", explored ? styles.explored : "", leaving ? styles.leaving : ""].filter(Boolean).join(" ")}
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
          <GarcyContinueArrow ready={formed} ariaLabel={continueLabel} onClick={() => void proceed()} />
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
        {flying && (
          <GarcyPixelHeadline
            lines={headline}
            insertWidth={headlineInsertWidth}
            reveal={resume ? "none" : "mount"}
            delayMs={headlineDelayMs}
            onComplete={() => setFormed(true)}
          />
        )}
      </div>
    </section>
  );
}

export default GarcyTornadoGallery;
