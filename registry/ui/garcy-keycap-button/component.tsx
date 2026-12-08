"use client";

import { useEffect, useRef, useState, type MouseEventHandler } from "react";
import { KeycapGlyph, type GarcyKeycapGlyph } from "./glyphs";
import { usePixelPulse } from "./pixel-pulse";
import styles from "./styles.module.css";

export type GarcyKeycapVariant = "shortcut" | "escape" | "accent" | "icon";

export interface GarcyKeycapButtonProps {
  /** shortcut: modifier + key; escape: bottom-left key legend; accent: highlight key with a glyph; icon: dark key with a glyph. */
  variant?: GarcyKeycapVariant;
  /** Main key legend ("K", "esc"). */
  keyLabel?: string;
  /** Modifier legend; "auto" shows the command glyph on Apple platforms and "ctrl" elsewhere. */
  modifier?: "auto" | "ctrl" | "command" | "none";
  ctrlLabel?: string;
  glyph?: GarcyKeycapGlyph;
  ariaLabel: string;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  disabled?: boolean;
  pixelHover?: boolean;
  className?: string;
}

export function GarcyKeycapButton({
  variant = "shortcut",
  keyLabel = "K",
  modifier = "auto",
  ctrlLabel = "ctrl",
  glyph = "none",
  ariaLabel,
  href,
  onClick,
  disabled = false,
  pixelHover = true,
  className,
}: GarcyKeycapButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { lit, pulsing } = usePixelPulse(ref, canvasRef, pixelHover && !disabled);
  const [apple, setApple] = useState(modifier === "command");
  useEffect(() => {
    if (modifier === "auto") setApple(/Mac|iPhone|iPad|iPod/i.test(navigator.platform));
    else setApple(modifier === "command");
  }, [modifier]);

  const classes = [styles.key, styles[variant], lit ? styles.lit : "", pulsing ? styles.pulsing : "", className ?? ""]
    .filter(Boolean)
    .join(" ");
  const legend =
    variant === "shortcut" ? (
      <span className={styles.legend}>
        {modifier !== "none" &&
          (apple ? <KeycapGlyph name="command" className={styles.command} /> : <span>{ctrlLabel}</span>)}
        <span>{keyLabel}</span>
      </span>
    ) : variant === "escape" ? (
      <span>{keyLabel}</span>
    ) : (
      <KeycapGlyph name={glyph} className={styles.glyph} />
    );
  const content = (
    <>
      {legend}
      <canvas ref={canvasRef} className={styles.pixels} aria-hidden="true" />
    </>
  );
  const assign = (node: HTMLElement | null) => {
    ref.current = node;
  };
  if (href) {
    return (
      <a ref={assign} className={classes} href={href} aria-label={ariaLabel} onClick={onClick}>
        {content}
      </a>
    );
  }
  return (
    <button ref={assign} className={classes} type="button" aria-label={ariaLabel} disabled={disabled} onClick={onClick}>
      {content}
    </button>
  );
}

export default GarcyKeycapButton;
