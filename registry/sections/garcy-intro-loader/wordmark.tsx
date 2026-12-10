"use client";

import { useEffect, useRef, useState } from "react";
import { pixelHover } from "./logo-pixels";
import styles from "./styles.module.css";

interface WordmarkProps {
  text: string;
  label: string;
  /** URL of a Lottie JSON animation drawn instead of the text wordmark. */
  lottieSrc?: string;
  play: boolean;
  /** Called once the authored animation has finished (right away for the text wordmark). */
  onDone?: () => void;
}

/** Length of the authored wordmark animation (76 frames at 25fps); the text wordmark keeps the same beat. */
const WORDMARK_MS = 3040;

/**
 * Big bottom wordmark, empty while loading. With `lottieSrc` it plays the authored animation once
 * and pixelates on hover; otherwise a text wordmark drops a dot that bursts into the word.
 */
export function Wordmark({ text, label, lottieSrc, play, onDone }: WordmarkProps) {
  const lottieRef = useRef<HTMLDivElement | null>(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  const [failed, setFailed] = useState(false);
  const useLottie = Boolean(lottieSrc) && !failed;

  useEffect(() => {
    if (!play || useLottie) return;
    const timer = window.setTimeout(() => doneRef.current?.(), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : WORDMARK_MS);
    return () => window.clearTimeout(timer);
  }, [play, useLottie]);

  useEffect(() => {
    const host = lottieRef.current;
    if (!lottieSrc || !host || !play) return;
    let disposed = false;
    let destroy = () => undefined as void;
    (async () => {
      const [{ default: lottie }, data] = await Promise.all([import("lottie-web/build/player/lottie_svg"), fetch(lottieSrc).then((r) => r.json())]);
      if (disposed) return;
      const animation = lottie.loadAnimation({ container: host, renderer: "svg", loop: false, autoplay: false, animationData: data, rendererSettings: { preserveAspectRatio: "xMidYMid meet", progressiveLoad: false } });
      let stopHover = () => undefined as void;
      destroy = () => {
        stopHover();
        animation.destroy();
      };
      await new Promise<void>((resolve, reject) => {
        animation.addEventListener("DOMLoaded", () => resolve());
        animation.addEventListener("data_failed", () => reject(new Error("logo failed")));
      });
      if (disposed) return;
      animation.goToAndStop(Math.min(75, animation.totalFrames - 1), true);
      const svg = host.querySelector("svg");
      const art = svg?.querySelector("g");
      if (!svg || !art) throw new Error("logo failed");
      const bounds = art.getBBox();
      svg.setAttribute("viewBox", `${bounds.x} ${bounds.y} ${bounds.width} ${bounds.height}`);
      svg.style.overflow = "visible";
      host.style.aspectRatio = `${bounds.width} / ${bounds.height}`;
      // Keep the bottom dot inside the stage while retaining every authored keyframe.
      const position = () => {
        const box = art.getBBox();
        const overflow = Math.max(0, box.y + box.height - bounds.y - bounds.height);
        svg.style.translate = `0 ${(-overflow * host.clientWidth) / bounds.width}px`;
      };
      animation.addEventListener("enterFrame", position);
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        position();
        doneRef.current?.();
        return;
      }
      animation.goToAndStop(0, true);
      position();
      await new Promise<void>((resolve) => {
        animation.addEventListener("complete", () => resolve());
        animation.play();
      });
      if (disposed) return;
      doneRef.current?.();
      stopHover = await pixelHover(host, svg);
      if (disposed) stopHover();
    })().catch(() => !disposed && setFailed(true));
    return () => {
      disposed = true;
      destroy();
    };
  }, [lottieSrc, play]);

  return (
    <div className={styles.logo} role="img" aria-label={label} ref={useLottie ? lottieRef : undefined}>
      {!useLottie && (
        <svg className={`${styles.wordmark} ${play ? styles.wordmarkPlay : ""}`} viewBox="0 0 1375 233" aria-hidden="true">
          <circle className={styles.wordmarkDot} cx="687.5" cy="150" r="34" />
          <text className={styles.wordmarkText} x="0" y="190" textLength="1375" lengthAdjust="spacingAndGlyphs">
            {text}
          </text>
        </svg>
      )}
    </div>
  );
}
