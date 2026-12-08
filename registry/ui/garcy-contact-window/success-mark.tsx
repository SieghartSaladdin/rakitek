"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./outcome.module.css";

/** Check mark that resolves from 5 to 64 canvas cells, then swaps to crisp SVG. */
export function SuccessMark() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [resolved, setResolved] = useState(false);
  useEffect(() => {
    const canvas = canvasRef.current;
    const paint = canvas?.getContext("2d");
    if (!canvas || !paint) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const source = document.createElement("canvas");
    const small = document.createElement("canvas");
    source.width = source.height = 64;
    const ink = source.getContext("2d");
    if (!ink) return;
    Object.assign(ink, { strokeStyle: getComputedStyle(canvas).color, lineWidth: 3, lineCap: "round", lineJoin: "round" });
    ink.beginPath();
    ink.moveTo(13, 33);
    ink.lineTo(26, 45);
    ink.lineTo(51, 18);
    ink.stroke();
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const p = reduced ? 1 : Math.min(1, (now - start) / 850);
      const cells = Math.round(5 + 59 * p * p);
      small.width = small.height = cells;
      small.getContext("2d")?.drawImage(source, 0, 0, cells, cells);
      paint.clearRect(0, 0, 64, 64);
      paint.imageSmoothingEnabled = false;
      paint.globalAlpha = Math.min(1, p * 4);
      paint.drawImage(small, 0, 0, 64, 64);
      if (p < 1) frame = requestAnimationFrame(tick);
      else setResolved(true);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <span className={`${styles.mark} ${resolved ? styles.resolved : ""}`} aria-hidden="true">
      <svg viewBox="0 0 64 64" fill="none">
        <path d="M13 33 26 45 51 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <canvas ref={canvasRef} width={64} height={64} />
    </span>
  );
}
