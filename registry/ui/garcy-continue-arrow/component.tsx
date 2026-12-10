"use client";

import { useEffect, useRef, type MouseEventHandler } from "react";
import { usePixelPulse } from "@registry/ui/garcy-glass-button/component";
import styles from "./styles.module.css";

export interface GarcyContinueArrowProps {
  /** The arrow only exists visually once the scene is ready; becoming ready materialises it coarse-to-fine and bounces it in. */
  ready?: boolean;
  ariaLabel: string;
  glyph?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** "float" keeps the gentle idle float after the entrance bounce. */
  motion?: "float" | "none";
  /** Hover/focus pixel pulse into the highlight colour. */
  pixelHover?: boolean;
  className?: string;
}

const SIZE = 72;

export function GarcyContinueArrow({
  ready = true,
  ariaLabel,
  glyph = "↓",
  onClick,
  motion = "float",
  pixelHover = true,
  className,
}: GarcyContinueArrowProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pulseRef = useRef<HTMLCanvasElement | null>(null);
  const { lit, pulsing } = usePixelPulse(buttonRef, pulseRef, pixelHover && ready);

  useEffect(() => {
    const canvas = canvasRef.current;
    const button = buttonRef.current;
    if (!ready || !canvas || !button || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    const source = document.createElement("canvas");
    const small = document.createElement("canvas");
    source.width = source.height = SIZE;
    const ink = source.getContext("2d");
    const sample = small.getContext("2d");
    if (!ctx || !ink || !sample) return;
    ink.strokeStyle = getComputedStyle(button).color;
    ink.lineWidth = 3;
    ink.lineCap = "round";
    ink.beginPath();
    ink.moveTo(36, 21);
    ink.lineTo(36, 50);
    ink.moveTo(24, 39);
    ink.lineTo(36, 51);
    ink.lineTo(48, 39);
    ink.stroke();
    button.dataset.materializing = "true";
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 850);
      const cells = Math.round(5 + 31 * p * p);
      small.width = small.height = cells;
      sample.drawImage(source, 0, 0, cells, cells);
      ctx.clearRect(0, 0, SIZE, SIZE);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(small, 0, 0, SIZE, SIZE);
      if (p < 1) frame = requestAnimationFrame(tick);
      else {
        ctx.clearRect(0, 0, SIZE, SIZE);
        delete button.dataset.materializing;
      }
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, SIZE, SIZE);
      delete button.dataset.materializing;
    };
  }, [ready]);

  return (
    <button
      ref={buttonRef}
      className={[styles.arrow, motion === "float" ? styles.float : "", lit ? styles.lit : "", pulsing ? styles.pulsing : "", className ?? ""].filter(Boolean).join(" ")}
      type="button"
      aria-label={ariaLabel}
      disabled={!ready}
      onClick={onClick}
    >
      <span aria-hidden="true">{glyph}</span>
      <canvas ref={canvasRef} className={styles.canvas} width={SIZE} height={SIZE} aria-hidden="true" />
      <canvas ref={pulseRef} className={styles.pixels} aria-hidden="true" />
    </button>
  );
}

export default GarcyContinueArrow;
