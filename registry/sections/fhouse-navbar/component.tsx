"use client";

import { useEffect, useState } from "react";
import { FhousePillButton } from "@registry/ui/fhouse-pill-button/component";
import { MobileDrawer } from "./MobileDrawer";
import styles from "./styles.module.css";

export interface FhouseNavLink {
  label: string;
  href: string;
  number?: string;
}

export interface FhouseNavbarProps {
  id?: string;
  brandName?: string;
  brandHref?: string;
  links?: FhouseNavLink[];
  mobileLinks?: FhouseNavLink[];
  activeHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  showSecondaryCta?: boolean;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  primaryMobileLabel?: string;
  showPrimaryCta?: boolean;
  menuLabel?: string;
  closeLabel?: string;
  navAriaLabel?: string;
}

const DEFAULT_LINKS: FhouseNavLink[] = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Clients", href: "#clients" },
  { label: "Approach", href: "#approach" },
  { label: "Tech", href: "#tech" },
];

const DEFAULT_MOBILE_LINKS: FhouseNavLink[] = [
  { label: "About", href: "#about", number: "01" },
  { label: "Programs", href: "#programs", number: "02" },
  { label: "Approach", href: "#approach", number: "03" },
  { label: "Technology", href: "#tech", number: "04" },
  { label: "Contact", href: "#footer", number: "05" },
];

function BrandGlyph({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="2" y="3" width="28" height="4.5" fill="currentColor" />
      <path d="M16 9.5L29 25H23.2L18 18.6V25H14V18.6L8.8 25H3L16 9.5Z" fill="currentColor" />
      <rect x="2" y="25.5" width="28" height="3.5" fill="currentColor" />
    </svg>
  );
}

function PlusIcon({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 8 8" fill="none" aria-hidden="true">
      <path
        d="M4.523 3.6H7.403V5.008H4.523V7.872H3.003V5.008H0.123V3.6H3.003V0.72H4.523V3.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function FhouseNavbar({
  id,
  brandName = "Keystone",
  brandHref = "#home",
  links = DEFAULT_LINKS,
  mobileLinks = DEFAULT_MOBILE_LINKS,
  activeHref,
  secondaryCtaLabel = "Contact Us",
  secondaryCtaHref = "#footer",
  showSecondaryCta = true,
  primaryCtaLabel = "Apply Now",
  primaryCtaHref = "#apply",
  primaryMobileLabel = "Apply",
  showPrimaryCta = true,
  menuLabel = "Menu",
  closeLabel = "Close",
  navAriaLabel = "Primary navigation",
}: FhouseNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <div id={id} className={styles.root}>
      <div className={styles.stickyNav}>
        <div className={styles.navPill}>
          {links.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`${styles.navLink}${activeHref === item.href ? ` ${styles.navLinkActive}` : ""}`}
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className={styles.glassLight} aria-hidden="true" />
      </div>

      <nav className={styles.navBar} aria-label={navAriaLabel}>
        <a href={brandHref} className={styles.logoLink}>
          <BrandGlyph className={styles.logoMark} />
          <span className={styles.wordmark}>{brandName}</span>
        </a>

        <div className={styles.desktopActions}>
          {showSecondaryCta && (
            <FhousePillButton label={secondaryCtaLabel} href={secondaryCtaHref} variant="grey" />
          )}
          {showPrimaryCta && (
            <FhousePillButton label={primaryCtaLabel} href={primaryCtaHref} variant="concrete" />
          )}
        </div>

        <a href={brandHref} className={styles.mobileLogo} aria-label={brandName}>
          <BrandGlyph className={styles.logoMark} />
        </a>

        <div className={styles.mobileActions}>
          <button
            type="button"
            className={styles.mobileMenuBtn}
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
          >
            <span>{menuLabel}</span>
            <PlusIcon className={styles.plusIcon} />
          </button>
          {showPrimaryCta && (
            <FhousePillButton label={primaryMobileLabel} href={primaryCtaHref} variant="concrete" />
          )}
        </div>

        <MobileDrawer
          open={menuOpen}
          brandHref={brandHref}
          brandName={brandName}
          closeLabel={closeLabel}
          links={mobileLinks}
          logoGlyph={<BrandGlyph className={styles.logoMark} />}
          onClose={() => setMenuOpen(false)}
        />
      </nav>
    </div>
  );
}
