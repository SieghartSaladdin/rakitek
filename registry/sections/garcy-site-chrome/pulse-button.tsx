"use client";

import { useRef, type ButtonHTMLAttributes } from "react";
import { usePixelPulse } from "@registry/ui/garcy-glass-button/component";
import styles from "./styles.module.css";

/** A chrome button that pixelates into the highlight colour on hover/focus. */
export function PulseButton({ className, children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { lit, pulsing } = usePixelPulse(ref, canvasRef, true);
  return (
    <button ref={ref} type="button" className={[className, lit ? styles.lit : "", pulsing ? styles.pulsing : ""].filter(Boolean).join(" ")} {...rest}>
      {children}
      <canvas ref={canvasRef} className={styles.pixels} aria-hidden="true" />
    </button>
  );
}
