"use client";

import { useRef, type MouseEventHandler, type ReactNode } from "react";
import { usePixelPulse } from "./pixel-pulse";
import styles from "./styles.module.css";

export { usePixelPulse } from "./pixel-pulse";

export type GarcyGlassTone = "smoke" | "mist" | "ghost" | "frost" | "veil";
export type GarcyGlassIcon = "arrow-right" | "arrow-left" | "calendar" | "none";

export interface GarcyGlassButtonProps {
  label: string;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  /** Glass fill: smoke/mist are the gallery controls, ghost/frost the form actions, veil the dimmed back pill. */
  tone?: GarcyGlassTone;
  icon?: GarcyGlassIcon;
  iconPosition?: "start" | "end";
  /** Small keycap after the label, e.g. "Enter". */
  keyHint?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  /** Hover/focus pulse into the highlight colour. */
  pixelHover?: boolean;
  ariaLabel?: string;
  target?: string;
  className?: string;
}

function Icon({ name }: { name: GarcyGlassIcon }) {
  if (name === "none") return null;
  if (name === "calendar") {
    return (
      <svg className={styles.icon} width="12" height="12.29" viewBox="0 0 12 12.29" fill="none" aria-hidden="true">
        <path d="M.21 1.89h11.58v10.19H.21zM2.73 0v1.9M9.27 0v1.9" stroke="currentColor" strokeWidth=".42" />
        <path d="M4.68 5.27v3.63M6.3 6c.6-.9 2.1-.6 2 .35-.1.8-1.1 1.4-2 2.3h2.2" stroke="currentColor" strokeWidth=".42" />
      </svg>
    );
  }
  const flip = name === "arrow-left";
  return (
    <svg
      className={styles.icon}
      width="10.25"
      height="10.25"
      viewBox="0 0 10.25 10.25"
      fill="none"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <circle cx="5.13" cy="5.13" r="4.96" stroke="currentColor" strokeWidth=".34" />
      <path d="M2.29 5.13h5.4M5 2.35l2.78 2.78L5 7.9" stroke="currentColor" strokeWidth=".34" />
    </svg>
  );
}

export function GarcyGlassButton({
  label,
  href,
  onClick,
  tone = "mist",
  icon = "arrow-right",
  iconPosition = "end",
  keyHint,
  type = "button",
  disabled = false,
  pixelHover = true,
  ariaLabel,
  target,
  className,
}: GarcyGlassButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { lit, pulsing } = usePixelPulse(ref, canvasRef, pixelHover && !disabled);
  const classes = [styles.button, styles[tone], lit ? styles.lit : "", pulsing ? styles.pulsing : "", className ?? ""]
    .filter(Boolean)
    .join(" ");
  const content = (
    <>
      {iconPosition === "start" && <Icon name={icon} />}
      <span className={styles.label}>{label}</span>
      {iconPosition === "end" && <Icon name={icon} />}
      {keyHint && <span className={styles.key}>{keyHint}</span>}
      <canvas ref={canvasRef} className={styles.pixels} aria-hidden="true" />
    </>
  );
  if (href) {
    return (
      <a
        ref={(node) => {
          ref.current = node;
        }}
        className={classes}
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        aria-label={ariaLabel}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }
  return (
    <button
      ref={(node) => {
        ref.current = node;
      }}
      className={classes}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      {content}
    </button>
  );
}

export default GarcyGlassButton;
