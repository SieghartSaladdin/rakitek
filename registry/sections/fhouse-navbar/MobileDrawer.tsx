"use client";

import type { ReactNode } from "react";
import type { FhouseNavLink } from "./component";
import styles from "./drawer.module.css";

interface MobileDrawerProps {
  open: boolean;
  brandHref: string;
  brandName: string;
  closeLabel: string;
  links: FhouseNavLink[];
  logoGlyph: ReactNode;
  onClose: () => void;
}

export function MobileDrawer({
  open,
  brandHref,
  brandName,
  closeLabel,
  links,
  logoGlyph,
  onClose,
}: MobileDrawerProps) {
  return (
    <div className={`${styles.mobileDrawer}${open ? ` ${styles.mobileDrawerOpen}` : ""}`}>
      <div className={styles.drawerPanel}>
        <div className={styles.drawerHeader}>
          <a href={brandHref} className={styles.drawerLogo} aria-label={brandName} onClick={onClose}>
            {logoGlyph}
          </a>
          <button type="button" className={styles.drawerCloseBtn} onClick={onClose}>
            <span>{closeLabel}</span>
            <svg className={styles.drawerCloseIcon} viewBox="0 0 8 8" fill="none" aria-hidden="true">
              <path
                d="M4.523 3.6H7.403V5.008H4.523V7.872H3.003V5.008H0.123V3.6H3.003V0.72H4.523V3.6Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
        <div className={styles.drawerLinks}>
          {links.map((item, idx) => (
            <a
              key={item.label}
              href={item.href}
              onClick={onClose}
              className={`${styles.drawerRow}${idx === links.length - 1 ? ` ${styles.drawerRowLast}` : ""}`}
            >
              <span className={styles.drawerRowLabel}>{item.label}</span>
              {item.number && <span className={styles.drawerRowNum}>{item.number}</span>}
            </a>
          ))}
        </div>
      </div>
      <div className={styles.drawerBackdrop} onClick={onClose} />
    </div>
  );
}
