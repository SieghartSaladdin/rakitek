"use client";

import { useEffect, useRef, useState } from "react";
import { EnterActions } from "./actions";
import { ambientMosaic, ditherFrame } from "./dither";
import { entrySpotlight } from "./spotlight";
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
  /** Dithered light that follows the mouse over the still once the buttons are shown. */
  spotlight?: boolean;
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
  spotlight = true,
}: GarcyIntroLoaderProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const ditherRef = useRef<HTMLCanvasElement | null>(null);
  const spotRef = useRef<HTMLCanvasElement | null>(null);
  const sourceRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);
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
    sourceRef.current = image;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let assetsReady = false;
    let lastStep = -1;
    let frame = 0;
    const timeout = window.setTimeout(() => (assetsReady = true), 4500);
    Promise.allSettled([visible.decode(), document.fonts.ready]).then(() => (assetsReady = true));
    const start = performance.now();
    const tick = (now: number) => {
      const visual = Math.min(1, (now - start) / (reduced ? 100 : minLoadMs));
      const p = Math.min(visual, assetsReady ? 1 : 0.95 * visual);
      const step = Math.min(2, Math.floor(p * 3));
      if (!reduced && image.naturalWidth && step !== lastStep) {
        ditherFrame(canvas, image, root, [4, 3, 2][step], [6, 12, 24][step], focal);
        canvas.style.opacity = "1";
        lastStep = step;
      }
      if (assetsReady && visual === 1) return setLoaded(true);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [imageSrc, focal, minLoadMs]);

  // Buttons are up: the reveal canvas hands over to the ambient mosaic and the cursor light.
  useEffect(() => {
    const root = rootRef.current, canvas = ditherRef.current, spot = spotRef.current, image = sourceRef.current;
    if (!ready || leaving || !root || !canvas || !image) return;
    canvas.style.opacity = "0";
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stopAmbient = reduced ? () => undefined : ambientMosaic(canvas, image, root, focal);
    const stopSpot = spotlight && spot ? entrySpotlight(root, spot, image, focal) : () => undefined;
    return () => {
      stopAmbient();
      stopSpot();
    };
  }, [ready, leaving, focal, spotlight]);

  const enter = (primary: boolean) => {
    if (leaving) return;
    setLeaving(true);
    onEnter?.(primary);
  };

  return (
    <section
      ref={rootRef}
      id={id}
      className={[styles.entry, styles[layout], loaded ? styles.loaded : "", ready ? styles.ready : "", leaving ? styles.leaving : ""].filter(Boolean).join(" ")}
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
      {spotlight && <canvas ref={spotRef} className={styles.spot} aria-hidden="true" />}
      <div className={styles.center}>
        <Wordmark text={wordmark} label={wordmarkLabel ?? wordmark} lottieSrc={lottieSrc} play={loaded} onDone={() => setReady(true)} />
        {!ready && (
          <p className={styles.status} role="status">
            {statusLabel}
          </p>
        )}
        {ready && (
          <EnterActions
            primaryLabel={primaryLabel}
            primaryNotes={primaryNotes}
            primaryAriaLabel={primaryAriaLabel}
            secondaryLabel={secondaryLabel}
            showSecondary={showSecondary}
            onEnter={enter}
          />
        )}
      </div>
    </section>
  );
}

export default GarcyIntroLoader;
