"use client";

import type { MouseEvent } from "react";
import styles from "./styles.module.css";

export type FhousePillVariant = "grey" | "concrete" | "purple" | "white" | "faded";

export interface FhousePillButtonProps {
  id?: string;
  label?: string;
  href?: string;
  variant?: FhousePillVariant;
  showArrow?: boolean;
  arrowAriaLabel?: string;
  type?: "button" | "submit" | "reset";
  className?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
}

function DiagonalArrowIcon({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 30 30"
      fill="none"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 5.48004L5.12878 0L30 0V24.6605L24.3272 30V17.7874C24.3272 14.8148 24.3567 12.1218 24.4182 9.70593L4.49358 29.4432L0.544933 25.124L20.4695 5.38767C18.1093 5.44982 15.4614 5.48004 12.5267 5.48004L0 5.48004Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function FhousePillButton({
  id,
  label = "Contact Us",
  href,
  variant = "grey",
  showArrow = true,
  arrowAriaLabel,
  type = "button",
  className,
  onClick,
}: FhousePillButtonProps) {
  const classes = [styles.button, styles[variant], className].filter(Boolean).join(" ");

  const content = (
    <>
      <span className={styles.label}>{label}</span>
      {showArrow && (
        <span className={styles.arrowBox} aria-label={arrowAriaLabel}>
          <DiagonalArrowIcon className={`${styles.arrow} ${styles.arrowFirst}`} />
          <DiagonalArrowIcon className={`${styles.arrow} ${styles.arrowSecond}`} />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a id={id} href={href} className={classes} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button id={id} type={type} className={classes} onClick={onClick}>
      {content}
    </button>
  );
}
