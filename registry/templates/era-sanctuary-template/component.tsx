"use client";

import type { ReactNode } from "react";
import styles from "./styles.module.css";

export interface EraSanctuaryTemplateProps {
  id?: string;
  chrome?: ReactNode;
  hero?: ReactNode;
  sections?: ReactNode;
  footer?: ReactNode;
  modal?: ReactNode;
  children?: ReactNode;
  skipLinkLabel?: string;
  mainId?: string;
  className?: string;
}

export function EraSanctuaryTemplate({
  id,
  chrome,
  hero,
  sections,
  footer,
  modal,
  children,
  skipLinkLabel = "Skip to content",
  mainId = "era-main",
  className = "",
}: EraSanctuaryTemplateProps) {
  return (
    <div
      id={id}
      className={`${styles.shell} ${className}`.trim()}
      data-rk-template="era-sanctuary-template"
    >
      <a className={styles.skipLink} href={`#${mainId}`}>
        {skipLinkLabel}
      </a>

      {chrome ? (
        <div className={styles.chromeSlot} data-template-slot="chrome">
          {chrome}
        </div>
      ) : null}

      <div className={styles.mainRegion}>
        <main id={mainId} tabIndex={-1}>
          {hero ? (
            <div className={styles.slotBlock} data-template-slot="hero">
              {hero}
            </div>
          ) : null}
          {sections ? (
            <div className={styles.slotBlock} data-template-slot="sections">
              {sections}
            </div>
          ) : null}
          {children}
        </main>
      </div>

      {footer ? (
        <div className={styles.footerSlot} data-template-slot="footer">
          {footer}
        </div>
      ) : null}

      {modal ? (
        <div className={styles.modalSlot} data-template-slot="modal">
          {modal}
        </div>
      ) : null}
    </div>
  );
}
