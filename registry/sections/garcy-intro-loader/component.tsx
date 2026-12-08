"use client";

import { useEffect, useRef, useState } from "react";
import { ambientMosaic, ditherFrame } from "./dither";
import styles from "./styles.module.css";
import { Wordmark } from "./wordmark";

export interface GarcyIntroLoaderProps {
  id?: string;
  /** standalone renders its own rounded stage; scene fills a positioned parent. */
  layout?: "standalone" | "scene";
  imageSrc: string;
  imageAlt?: string;
  /** Horizontal focal point of the still, 0 (left) to 1 (right). */
  focal?: number;
  introLines?: string[];
  showIntro?: boolean;
  sinceLabel?: string;
  showSince?: boolean;
  wordmark?: string;
  wordmarkLabel?: string;
  lottieSrc?: string;
  statusLabel?: string;
  primaryLabel?: string;
  primaryNotes?: string[];
  primaryAriaLabel?: string;
  secondaryLabel?: string;
  showSecondary?: boolean;
  /** Called with true for the primary (sound on) choice and false for the secondary one. */
  onEnter?: (primary: boolean) => void;
  /** Minimum loading reveal time in ms. */
  minLoadMs?: number;
}

export function GarcyIntroLoader({
  id,
  layout = "standalone",
  imageSrc,
  imageAlt = "",
  focal = 0.5,
  introLines = [],
  showIntro = true,
  sinceLabel = "Joy through design since 2008",
  showSince = true,
  wordmark = "studio*name",
  wordmarkLabel,
  lottieSrc,
  statusLabel = "Getting things ready",
  primaryLabel = "Enter studio",
  primaryNotes = ["cookies on", "sound on"],
  primaryAriaLabel,
  secondaryLabel = "Enter without cookies",
  showSecondary = true,
  onEnter,
  minLoadMs = 1600,
}: GarcyIntroLoaderProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const ditherRef = useRef<HTMLCanvasElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const visible = imageRef.current;
    const canvas = ditherRef.current;
    if (!root || !visible || !canvas) return;
    // Pixel reads need a CORS-clean copy; without one the mosaic still draws, just undithered.
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.src = imageSrc;
    image.onerror = () => {
      image.onerror = null;
      image.removeAttribute("crossorigin");
      image.src = imageSrc;
    };
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let loaded = false;
    let lastStep = -1;
    let frame = 0;
    let stopAmbient = () => undefined as void;
    const timeout = window.setTimeout(() => (loaded = true), 4500);
    Promise.allSettled([visible.decode(), document.fonts.ready]).then(() => (loaded = true));
    const start = performance.now();
    const tick = (now: number) => {
      const visual = Math.min(1, (now - start) / (reduced ? 100 : minLoadMs));
      const p = Math.min(visual, loaded ? 1 : 0.95 * visual);
      setProgress(p);
      const step = Math.min(2, Math.floor(p * 3));
      if (!reduced && image.naturalWidth && step !== lastStep) {
        ditherFrame(canvas, image, root, [4, 3, 2][step], [6, 12, 24][step], focal);
        canvas.style.opacity = "1";
        lastStep = step;
      }
      if (loaded && visual === 1) {
        setReady(true);
        canvas.style.opacity = "0";
        if (!reduced) stopAmbient = ambientMosaic(canvas, image, root, focal);
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
      stopAmbient();
    };
  }, [imageSrc, focal, minLoadMs]);

  const enter = (primary: boolean) => {
    setLeaving(true);
    onEnter?.(primary);
  };

  return (
    <section
      ref={rootRef}
      id={id}
      className={[styles.entry, styles[layout], ready ? styles.ready : "", leaving ? styles.leaving : ""].filter(Boolean).join(" ")}
      aria-label={wordmarkLabel ?? wordmark}
      style={{ ["--focal" as string]: `${focal * 100}%` }}
    >
      <img ref={imageRef} className={styles.image} src={imageSrc} alt={imageAlt} fetchPriority="high" />
      {showIntro && introLines.length > 0 && (
        <p className={styles.intro}>
          {introLines.map((line, i) => (
            <span key={line}>
              {i > 0 && <br />}
              {line}
            </span>
          ))}
        </p>
      )}
      {showSince && (
        <p className={styles.since}>
          <svg width="11" height="12" viewBox="0 0 10.6 11.72" fill="none" aria-hidden="true">
            <path d="M5.32 0v11.72M.24 2.92l10.12 5.86M.24 8.78l10.12-5.86" stroke="currentColor" strokeWidth=".93" />
          </svg>
          {sinceLabel}
        </p>
      )}
      <canvas ref={ditherRef} className={styles.dither} aria-hidden="true" />
      <div className={styles.center}>
        <Wordmark text={wordmark} label={wordmarkLabel ?? wordmark} lottieSrc={lottieSrc} progress={progress} play={ready} />
        {!ready && (
          <p className={styles.status} role="status">
            {statusLabel}
          </p>
        )}
        {ready && (
          <div className={styles.actions}>
            <button className={styles.primary} type="button" aria-label={primaryAriaLabel} onClick={() => enter(true)}>
              <span>{primaryLabel}</span>
              {primaryNotes.length > 0 && (
                <span className={styles.notes}>
                  {primaryNotes.map((note) => (
                    <span key={note}>{note}</span>
                  ))}
                </span>
              )}
              <svg className={styles.art} width="52.5" height="15.6" viewBox="0 0 52.5 15.6" fill="currentColor" aria-hidden="true">
                {[5, 10, 14, 8, 12, 15, 9, 6, 11, 13, 7, 4].map((h, i) => (
                  <rect key={i} x={i * 4.5} y={(15.6 - h) / 2} width="1.6" height={h} rx=".8" />
                ))}
              </svg>
            </button>
            {showSecondary && (
              <button className={styles.secondary} type="button" onClick={() => enter(false)}>
                {secondaryLabel}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default GarcyIntroLoader;
