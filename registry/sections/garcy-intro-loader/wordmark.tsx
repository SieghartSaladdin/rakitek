"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./styles.module.css";

interface WordmarkProps {
  text: string;
  label: string;
  /** URL of a Lottie JSON animation drawn instead of the text wordmark. */
  lottieSrc?: string;
  /** Load progress 0..1; the text wordmark fills left-to-right with it. */
  progress: number;
  play: boolean;
}

/** Big bottom wordmark: an authored Lottie animation when given, else a text wordmark that fills with load progress. */
export function Wordmark({ text, label, lottieSrc, progress, play }: WordmarkProps) {
  const lottieRef = useRef<HTMLDivElement | null>(null);
  const [lottieReady, setLottieReady] = useState(false);

  useEffect(() => {
    const host = lottieRef.current;
    if (!lottieSrc || !host || !play) return;
    let disposed = false;
    let destroy = () => undefined as void;
    (async () => {
      const [{ default: lottie }, data] = await Promise.all([import("lottie-web/build/player/lottie_svg"), fetch(lottieSrc).then((r) => r.json())]);
      if (disposed) return;
      const animation = lottie.loadAnimation({ container: host, renderer: "svg", loop: false, autoplay: false, animationData: data, rendererSettings: { preserveAspectRatio: "xMidYMid meet" } });
      destroy = () => animation.destroy();
      animation.addEventListener("DOMLoaded", () => {
        const svg = host.querySelector("svg");
        const art = svg?.querySelector("g");
        if (svg && art) {
          animation.goToAndStop(animation.totalFrames - 1, true);
          const box = (art as SVGGElement).getBBox();
          svg.setAttribute("viewBox", `${box.x} ${box.y} ${box.width} ${box.height}`);
          svg.style.overflow = "visible";
          host.style.aspectRatio = `${box.width} / ${box.height}`;
        }
        setLottieReady(true);
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        animation.goToAndStop(0, true);
        animation.play();
      });
    })().catch(() => setLottieReady(false));
    return () => {
      disposed = true;
      destroy();
    };
  }, [lottieSrc, play]);

  return (
    <div className={styles.logo} role="img" aria-label={label} ref={lottieSrc ? lottieRef : undefined}>
      {!lottieReady && (
        <svg className={styles.wordmark} viewBox="0 0 1375 233" aria-hidden="true">
          <text x="0" y="190" textLength="1375" lengthAdjust="spacingAndGlyphs" className={styles.wordmarkGhost}>
            {text}
          </text>
          <text x="0" y="190" textLength="1375" lengthAdjust="spacingAndGlyphs" style={{ clipPath: `inset(0 ${100 - progress * 100}% 0 0)` }}>
            {text}
          </text>
        </svg>
      )}
    </div>
  );
}
