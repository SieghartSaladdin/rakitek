"use client";

import type { ReactNode } from "react";
import styles from "./styles.module.css";

export interface FhouseEditorialShellProps {
  id?: string;
  skipLabel?: string;
  mainId?: string;
  header?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
}

export function FhouseEditorialShell({
  id = "home",
  skipLabel = "Skip to main content",
  mainId = "main-content",
  header,
  children,
  footer,
}: FhouseEditorialShellProps) {
  return (
    <div id={id} className={styles.shell}>
      <a href={`#${mainId}`} className={styles.skipLink}>
        {skipLabel}
      </a>
      {header}
      <main id={mainId} className={styles.main}>
        {children}
      </main>
      {footer}
    </div>
  );
}
