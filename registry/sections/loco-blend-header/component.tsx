"use client";

import { useState, type MouseEvent } from "react";
import { LocoShuffleText } from "@registry/ui/loco-shuffle-text/component";
import styles from "./styles.module.css";

export interface LocoHeaderLink {
  label: string;
  href: string;
  external?: boolean;
  current?: boolean;
}

export interface LocoBlendHeaderProps {
  id?: string;
  brandName?: string;
  brandSuffix?: string;
  brandHref?: string;
  links?: LocoHeaderLink[];
  cta?: LocoHeaderLink;
  showCta?: boolean;
  showEmblem?: boolean;
  blendOverHero?: boolean;
  hiddenOnScroll?: boolean;
  menuOpenLabel?: string;
  menuCloseLabel?: string;
  navAriaLabel?: string;
  mobileNavAriaLabel?: string;
  languageLabel?: string;
  languageHref?: string;
  showLanguageSwitcher?: boolean;
  locationLabel?: string;
  locationCode?: string;
  onNavigate?: (href: string, event: MouseEvent<HTMLAnchorElement>) => void;
}

const DEFAULT_LINKS: LocoHeaderLink[] = [
  { label: "Work", href: "#work" },
  { label: "Agency", href: "#agency" },
  { label: "Careers", href: "#careers" },
  { label: "Store", href: "#store" },
];

const DEFAULT_CTA: LocoHeaderLink = {
  label: "Let's talk",
  href: "#contact",
};

export function LocoBlendHeader({
  id,
  brandName = "Meridian",
  brandSuffix = "®",
  brandHref = "#top",
  links = DEFAULT_LINKS,
  cta = DEFAULT_CTA,
  showCta = true,
  showEmblem = true,
  blendOverHero = false,
  hiddenOnScroll = false,
  menuOpenLabel = "Menu",
  menuCloseLabel = "Close",
  navAriaLabel = "Main navigation",
  mobileNavAriaLabel = "Mobile navigation",
  languageLabel = "Français",
  languageHref = "#lang",
  showLanguageSwitcher = true,
  locationLabel = "Montréal, Quebec",
  locationCode = "MTL",
  onNavigate,
}: LocoBlendHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (href: string, event: MouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false);
    if (onNavigate) onNavigate(href, event);
  };

  const headerClass = [
    styles.header,
    blendOverHero && !menuOpen ? styles.headerBlend : "",
    menuOpen ? styles.headerMenuOpen : "",
    hiddenOnScroll && !menuOpen ? styles.headerHidden : "",
  ]
    .filter(Boolean)
    .join(" ");

  const allMobileLinks = showCta ? [...links, cta] : links;

  return (
    <>
      <div
        className={`${styles.headerBg}${blendOverHero && !menuOpen ? ` ${styles.headerBgHidden}` : ""}`}
      />
      <header id={id}>
        <div className={headerClass}>
          <a
            href={brandHref}
            className={styles.logo}
            onClick={(e) => handleLinkClick(brandHref, e)}
          >
            <LocoShuffleText text={brandName} className={styles.logoInner} />
            {brandSuffix}
          </a>

          {showEmblem && (
            <span aria-hidden="true" className={styles.icon}>
              <svg
                className={styles.iconSvg}
                viewBox="0 0 42 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M5 10h10M10 5v10M6.5 6.5l7 7M13.5 6.5l-7 7" />
                <path d="M27 10h10M32 5v10M28.5 6.5l7 7M35.5 6.5l-7 7" />
                <path d="M13 6c4-4 12-4 16 0" />
              </svg>
            </span>
          )}

          <nav className={styles.menu} aria-label={navAriaLabel}>
            <ul className={styles.menuList}>
              {links.map((item) => (
                <li key={item.label} className={styles.menuItem}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className={`${styles.navLink}${item.current ? ` ${styles.current}` : ""}`}
                    onClick={(e) => handleLinkClick(item.href, e)}
                  >
                    <LocoShuffleText text={item.label} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {showCta && (
            <a
              href={cta.href}
              target={cta.external ? "_blank" : undefined}
              rel={cta.external ? "noopener noreferrer" : undefined}
              className={`${styles.cta}${cta.current ? ` ${styles.current}` : ""}`}
              onClick={(e) => handleLinkClick(cta.href, e)}
            >
              <LocoShuffleText text={cta.label} />
            </a>
          )}

          <button
            type="button"
            className={styles.toggler}
            aria-expanded={menuOpen}
            aria-controls={`${id ?? "loco-header"}-mobile-menu`}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? menuCloseLabel : menuOpenLabel}
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav
          className={styles.mobileDrawer}
          id={`${id ?? "loco-header"}-mobile-menu`}
          aria-label={mobileNavAriaLabel}
        >
          <div className={styles.mobileInner}>
            <ul className={styles.mobileNav}>
              {allMobileLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className={`${styles.mobileLink}${item.current ? ` ${styles.mobileCurrent}` : ""}`}
                    onClick={(e) => handleLinkClick(item.href, e)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className={styles.mobileFooter}>
              {showLanguageSwitcher ? (
                <a
                  href={languageHref}
                  className={styles.langLink}
                  onClick={(e) => handleLinkClick(languageHref, e)}
                >
                  {languageLabel}
                </a>
              ) : (
                <span />
              )}
              <span className={styles.location}>
                <span className={styles.srOnly}>{locationLabel}</span>
                <span aria-hidden="true">{locationCode}</span>
              </span>
            </div>
          </div>
        </nav>
      )}
    </>
  );
}
