"use client";

import styles from "./styles.module.css";

export type FhouseQuoteVariant = "blue" | "dark" | "blur" | "purple" | "grey" | "mint";

export interface FhouseQuoteCardProps {
  id?: string;
  quoteLines?: string[];
  author?: string;
  role?: string;
  variant?: FhouseQuoteVariant;
  className?: string;
}

const DEFAULT_LINES = [
  "The only capital partner",
  "that keeps pace with",
  "all-cash acquisitions",
  "on tight timelines.",
];

export function FhouseQuoteCard({
  id,
  quoteLines = DEFAULT_LINES,
  author = "Steven B.",
  role = "Property Investor",
  variant = "blue",
  className,
}: FhouseQuoteCardProps) {
  const classes = [styles.card, styles[variant], className].filter(Boolean).join(" ");

  return (
    <div id={id} className={classes}>
      <div className={styles.quoteWrap}>
        <blockquote className={styles.quote}>
          {quoteLines.map((line, idx) => (
            <span key={`${line}-${idx}`}>
              {idx > 0 && <br />}
              {line}
            </span>
          ))}
        </blockquote>
      </div>
      <div className={styles.meta}>
        <p className={styles.author}>{author}</p>
        <p className={styles.role}>{role}</p>
      </div>
    </div>
  );
}
