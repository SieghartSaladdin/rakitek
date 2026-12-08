"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { pixelMask } from "./pixel-mask";
import label from "./label.module.css";
import styles from "./styles.module.css";

export interface GarcyFloppyDiskProps {
  /** ink: dark shell with an accent label; paper: light shell with a highlight label. */
  tone?: "ink" | "paper";
  /** Overrides the label/edge glow colour (any CSS colour). */
  accentColor?: string;
  labelTitle?: string;
  editionLines?: string[];
  serial?: string;
  emboss?: string;
  etch?: string;
  /** Drag (pointer or arrow keys) to spin the disk in 3D. */
  draggable?: boolean;
  /** Dissolves the disk in 16px cells when true, and re-assembles it when false. */
  hidden?: boolean;
  /** Scale unit; 1 renders the 280x292 original. */
  scale?: number;
  ariaLabel?: string;
  className?: string;
}

export function GarcyFloppyDisk({
  tone = "ink",
  accentColor,
  labelTitle = "studio*disk",
  editionLines = ["JOY THROUGH DESIGN", "STUDIO ARCHIVE / 01"],
  serial = "SD-2026",
  emboss = "s*",
  etch = "HD · 1.44 MB",
  draggable = true,
  hidden = false,
  scale = 1,
  ariaLabel = "Drag to rotate the disk",
  className,
}: GarcyFloppyDiskProps) {
  const gripRef = useRef<HTMLButtonElement | null>(null);
  const modelRef = useRef<HTMLSpanElement | null>(null);
  const first = useRef(true);

  useEffect(() => {
    const grip = gripRef.current;
    if (!grip || !draggable) return;
    let drag: { id: number; x: number; y: number; rx: number; ry: number } | null = null;
    let rx = 0;
    let ry = 0;
    const apply = () => {
      grip.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    };
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, rx, ry };
      grip.setPointerCapture(e.pointerId);
      grip.dataset.dragging = "true";
    };
    const move = (e: PointerEvent) => {
      if (!drag || drag.id !== e.pointerId) return;
      rx = Math.max(-65, Math.min(65, drag.rx - (e.clientY - drag.y) * 0.3));
      ry = drag.ry + (e.clientX - drag.x) * 0.4;
      apply();
    };
    const up = () => {
      drag = null;
      delete grip.dataset.dragging;
    };
    const key = (e: KeyboardEvent) => {
      const step = { ArrowLeft: [0, -15], ArrowRight: [0, 15], ArrowUp: [10, 0], ArrowDown: [-10, 0] }[e.key];
      if (!step) return;
      e.preventDefault();
      rx = Math.max(-65, Math.min(65, rx + step[0]));
      ry += step[1];
      apply();
    };
    grip.addEventListener("pointerdown", down);
    grip.addEventListener("pointermove", move);
    grip.addEventListener("pointerup", up);
    grip.addEventListener("pointercancel", up);
    grip.addEventListener("keydown", key);
    return () => {
      grip.removeEventListener("pointerdown", down);
      grip.removeEventListener("pointermove", move);
      grip.removeEventListener("pointerup", up);
      grip.removeEventListener("pointercancel", up);
      grip.removeEventListener("keydown", key);
    };
  }, [draggable]);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      if (!hidden) return;
    }
    const model = modelRef.current;
    if (!model) return;
    return pixelMask(model, hidden);
  }, [hidden]);

  const style = { "--u": `${scale}px`, ...(accentColor ? { "--light": accentColor } : {}) } as CSSProperties;
  return (
    <div className={[styles.stage, hidden ? styles.isHidden : "", className ?? ""].filter(Boolean).join(" ")} style={style}>
      <button ref={gripRef} className={styles.grip} type="button" aria-label={ariaLabel} tabIndex={draggable ? 0 : -1}>
        <span ref={modelRef} className={[styles.model, styles[tone]].join(" ")} aria-hidden="true">
          <span className={`${styles.face} ${styles.back}`}>
            <span className={styles.hub} />
            <span className={styles.groove} />
          </span>
          <span className={`${styles.edge} ${styles.edgeLeft}`} />
          <span className={`${styles.edge} ${styles.edgeRight}`} />
          <span className={`${styles.edge} ${styles.edgeTop}`} />
          <span className={`${styles.edge} ${styles.edgeBottom}`} />
          <span className={`${styles.face} ${styles.front}`}>
            <span className={label.grain} />
            <span className={label.track} />
            <span className={label.arrow}>{"↑"}</span>
            <span className={label.emboss}>{emboss}</span>
            <span className={label.shutter}>
              <span className={label.slot} />
              <span className={label.etch}>{etch}</span>
            </span>
            <span className={label.label}>
              <span className={label.labelTitle}>{labelTitle}</span>
              <span className={label.rule} />
              <span className={label.edition}>
                {editionLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </span>
              <span className={label.barcode} />
              <span className={label.serial}>{serial}</span>
            </span>
            <span className={`${label.notch} ${label.notchLeft}`} />
            <span className={`${label.notch} ${label.notchRight}`} />
            <span className={label.seam} />
          </span>
        </span>
      </button>
    </div>
  );
}

export default GarcyFloppyDisk;
