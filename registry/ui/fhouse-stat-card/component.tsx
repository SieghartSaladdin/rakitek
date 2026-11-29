"use client";

import styles from "./styles.module.css";

export type FhouseStatVariant = "purple" | "blue" | "mint" | "charcoal" | "concrete";

export interface FhouseStatCardProps {
  id?: string;
  value?: string;
  label?: string;
  variant?: FhouseStatVariant;
  className?: string;
}

export function FhouseStatCard({
  id,
  value = "18",
  label = "Custom Loan Products",
  variant = "purple",
  className,
}: FhouseStatCardProps) {
  const classes = [styles.card, styles[variant], className].filter(Boolean).join(" ");

  return (
    <div id={id} className={classes}>
      <div className={styles.value}>{value}</div>
      <div className={styles.footer}>
        <p className={styles.label}>{label}</p>
      </div>
    </div>
  );
}
