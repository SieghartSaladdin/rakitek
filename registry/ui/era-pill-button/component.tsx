"use client";

import React from "react";
import styles from "./styles.module.css";

export interface EraPillButtonProps {
  id?: string;
  label?: string;
  href?: string;
  ariaLabel?: string;
  type?: "button" | "submit" | "reset";
  tone?: "on-light" | "on-color" | "on-dark";
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  className?: string;
}

export function EraPillButton({
  id,
  label = "Explore Ground + basement",
  href,
  ariaLabel,
  type = "button",
  tone = "on-light",
  onClick,
  className = "",
}: EraPillButtonProps) {
  const toneClass =
    tone === "on-color"
      ? styles.toneOnColor
      : tone === "on-dark"
        ? styles.toneOnDark
        : styles.toneOnLight;

  const content = (
    <>
      <span className={styles.label}>
        <span className={styles.labelText}>{label}</span>
      </span>
      <span className={styles.bg} aria-hidden="true">
        <span className={styles.bgFill} />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        id={id}
        href={href}
        aria-label={ariaLabel ?? label}
        className={`${styles.btn} ${toneClass} ${className}`.trim()}
        onClick={(e) => {
          if (onClick) {
            e.preventDefault();
            onClick(e);
          }
        }}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      id={id}
      type={type}
      aria-label={ariaLabel ?? label}
      className={`${styles.btn} ${toneClass} ${className}`.trim()}
      onClick={onClick}
    >
      {content}
    </button>
  );
}
