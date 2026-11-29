"use client";

import type { MouseEvent } from "react";
import { LocoShuffleText } from "@registry/ui/loco-shuffle-text/component";
import styles from "./styles.module.css";

export interface LocoRuledButtonProps {
  id?: string;
  label: string;
  href?: string;
  icon?: string;
  fullWidth?: boolean;
  noMinWidth?: boolean;
  external?: boolean;
  ariaLabel?: string;
  className?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
}

export function LocoRuledButton({
  id,
  label,
  href,
  icon = "→",
  fullWidth = false,
  noMinWidth = false,
  external = false,
  ariaLabel,
  className,
  onClick,
}: LocoRuledButtonProps) {
  const classes = [
    styles.button,
    fullWidth ? styles.full : "",
    noMinWidth ? styles.noMinWidth : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <a
        id={id}
        href={href}
        className={classes}
        data-icon={icon || undefined}
        aria-label={ariaLabel}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onClick={onClick}
      >
        <LocoShuffleText text={label} className={styles.label} />
      </a>
    );
  }

  return (
    <button
      id={id}
      type="button"
      className={classes}
      data-icon={icon || undefined}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <LocoShuffleText text={label} className={styles.label} />
    </button>
  );
}
