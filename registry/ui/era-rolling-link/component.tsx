"use client";

import React from "react";
import styles from "./styles.module.css";

export interface EraRollingLinkProps {
  id?: string;
  href?: string;
  label?: string;
  lines?: string[];
  ariaLabel?: string;
  variant?: "nav" | "underline";
  textSize?: "l1" | "l2" | "h6";
  tone?: "on-light" | "on-color" | "on-dark";
  tabMode?: boolean;
  isActive?: boolean;
  external?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}

export function EraRollingLink({
  id,
  href = "#top",
  label = "Book a call",
  lines,
  ariaLabel,
  variant = "nav",
  textSize,
  tone = "on-color",
  tabMode = false,
  isActive = false,
  external = false,
  onClick,
  className = "",
}: EraRollingLinkProps) {
  const resolvedSize = textSize ?? (variant === "underline" ? "h6" : "l2");
  const sizeClass =
    resolvedSize === "l1"
      ? styles.sizeL1
      : resolvedSize === "h6"
        ? styles.sizeH6
        : styles.sizeL2;
  const toneClass =
    tone === "on-light"
      ? styles.toneOnLight
      : tone === "on-dark"
        ? styles.toneOnDark
        : styles.toneOnColor;

  const isUnderline = variant === "underline";

  const renderPrimary = () => {
    if (isUnderline && lines && lines.length > 0) {
      return (
        <span className={`${sizeClass} ${styles.linesCol}`}>
          {lines.map((lineText, idx) => (
            <span key={`${lineText}-${idx}`} className={styles.lineWrap}>
              {lineText}
              <span className={styles.line} aria-hidden="true" />
            </span>
          ))}
        </span>
      );
    }
    if (isUnderline) {
      return (
        <span className={sizeClass}>
          <span className={styles.lineWrap}>
            {label}
            <span className={styles.line} aria-hidden="true" />
          </span>
        </span>
      );
    }
    return <span className={sizeClass}>{label}</span>;
  };

  const renderSecondary = () => {
    if (isUnderline && lines && lines.length > 0) {
      return (
        <span className={`${sizeClass} ${styles.linesCol}`}>
          {lines.map((lineText, idx) => (
            <span key={`${lineText}-${idx}`} className={styles.lineWrap}>
              {lineText}
            </span>
          ))}
        </span>
      );
    }
    return <span className={sizeClass}>{label}</span>;
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      e.preventDefault();
      onClick(e);
    }
  };

  return (
    <a
      id={id}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={ariaLabel ?? (lines ? lines.join(" ") : label)}
      aria-current={tabMode && isActive ? "true" : undefined}
      className={`${styles.link} ${toneClass} ${isUnderline ? styles.underlineLink : ""} ${tabMode ? styles.tabMode : ""} ${tabMode && isActive ? styles.tabModeActive : ""} ${className}`.trim()}
      onClick={handleClick}
    >
      <span className={styles.track}>
        <span className={styles.layerPrimary}>{renderPrimary()}</span>
        <span aria-hidden="true" className={styles.layerSecondary}>
          {renderSecondary()}
        </span>
      </span>
    </a>
  );
}
