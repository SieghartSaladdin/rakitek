"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { EraRollingLink } from "@registry/ui/era-rolling-link/component";
import styles from "./styles.module.css";

export interface EraHeaderSecondaryLink {
  label: string;
  href: string;
  onClick?: () => void;
}

export interface EraHeaderChromeProps {
  id?: string;
  tone?: "on-color" | "on-light" | "on-dark";
  logoHref?: string;
  logoAriaLabel?: string;
  badgeText?: string;
  primaryLinkLines?: string[];
  primaryLinkHref?: string;
  primaryLinkAriaLabel?: string;
  secondaryLinks?: EraHeaderSecondaryLink[];
  showScrollRail?: boolean;
  showScrollHint?: boolean;
  scrollHintLabel?: string;
  menuLabel?: string;
  closeLabel?: string;
  openMenuAriaLabel?: string;
  closeMenuAriaLabel?: string;
  mobileMenuOpen?: boolean;
  onToggleMobileMenu?: () => void;
  onLogoClick?: () => void;
  className?: string;
}

const DEFAULT_SECONDARY: EraHeaderSecondaryLink[] = [
  { label: "Book a call", href: "#book-call" },
  { label: "Contact", href: "#contact" },
];

export function EraHeaderChrome({
  id,
  tone = "on-color",
  logoHref = "#hero",
  logoAriaLabel = "Back to top",
  badgeText = "SOLARA RESIDENCES · SOLARA RESIDENCES · ",
  primaryLinkLines = ["Select", "a Residence"],
  primaryLinkHref = "#residences",
  primaryLinkAriaLabel = "Select a Residence",
  secondaryLinks = DEFAULT_SECONDARY,
  showScrollRail = true,
  showScrollHint = true,
  scrollHintLabel = "Scroll",
  menuLabel = "Menu",
  closeLabel = "Close",
  openMenuAriaLabel = "Open menu",
  closeMenuAriaLabel = "Close menu",
  mobileMenuOpen = false,
  onToggleMobileMenu,
  onLogoClick,
  className = "",
}: EraHeaderChromeProps) {
  const badgeRef = useRef<SVGSVGElement | null>(null);
  const sBarRef = useRef<HTMLDivElement | null>(null);
  const [scrollPct, setScrollPct] = useState(0);
  const [internalMenuOpen, setInternalMenuOpen] = useState(false);
  const pathId = useId();
  const isOpen = onToggleMobileMenu ? mobileMenuOpen : internalMenuOpen;

  useEffect(() => {
    const badgeEl = badgeRef.current;
    if (!badgeEl) return;
    let angle = 0;
    const tick = (_time: number, delta: number) => {
      angle += 24 * (Math.min(delta, 100) / 1000);
      gsap.set(badgeEl, { rotation: angle, transformOrigin: "center center" });
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
    };
  }, []);

  useEffect(() => {
    if (!showScrollRail) return;
    const onScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      setScrollPct(Math.round(ratio * 100));
      if (sBarRef.current) {
        sBarRef.current.style.setProperty("--progress", `${ratio * 100}%`);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [showScrollRail]);

  const toneClass =
    tone === "on-light"
      ? styles.toneOnLight
      : tone === "on-dark"
        ? styles.toneOnDark
        : styles.toneOnColor;

  const handleToggle = () => {
    if (onToggleMobileMenu) onToggleMobileMenu();
    else setInternalMenuOpen((prev) => !prev);
  };

  return (
    <header id={id} className={`${styles.chrome} ${toneClass} ${className}`.trim()}>
      <a
        href={logoHref}
        aria-label={logoAriaLabel}
        className={styles.headerLogo}
        onClick={(e) => {
          if (onLogoClick) {
            e.preventDefault();
            onLogoClick();
          }
        }}
      >
        <span className={styles.logoSymbol} aria-hidden="true">
          <svg width="100%" height="100%" viewBox="0 0 40 40" fill="none">
            <path d="M6.56 9.12C4.82 7.39 4.69 4.69 4.69 4.69C4.69 4.69 7.38 4.82 9.12 6.56C10.86 8.3 10.99 10.99 10.99 10.99C10.99 10.99 8.29 10.86 6.56 9.12Z" fill="currentColor" />
            <path d="M20 0L16.16 8.12C15.59 9.31 15.59 10.69 16.16 11.88L18.5 16.83C17.77 17.18 17.19 17.78 16.85 18.51L11.88 16.16C10.69 15.59 9.31 15.59 8.12 16.16L0 20V19.18C0 18.35 0.42 17.58 1.12 17.14L7.64 13C9.08 12.08 10.92 12.08 12.36 13L14.11 14.11L13 12.36C12.08 10.92 12.08 9.08 13 7.64L17.14 1.12C17.58 0.42 18.35 0 19.18 0H20Z" fill="currentColor" />
            <path d="M33.44 30.88C35.18 32.61 35.31 35.31 35.31 35.31C35.31 35.31 32.62 35.18 30.88 33.44C29.14 31.7 29.01 29.01 29.01 29.01C29.01 29.01 31.71 29.14 33.44 30.88Z" fill="currentColor" />
            <path d="M20 40L23.84 31.88C24.41 30.69 24.41 29.31 23.84 28.12L21.5 23.17C22.23 22.82 22.81 22.22 23.15 21.49L28.12 23.84C29.31 24.41 30.69 24.41 31.88 23.84L40 20V20.82C40 21.65 39.58 22.42 38.88 22.86L32.36 27C30.92 27.92 29.08 27.92 27.64 27L25.89 25.89L27 27.64C27.92 29.08 27.92 30.92 27 32.36L22.86 38.88C22.42 39.58 21.65 40 20.82 40H20Z" fill="currentColor" />
            <path d="M30.88 6.56C32.61 4.82 35.31 4.69 35.31 4.69C35.31 4.69 35.18 7.38 33.44 9.12C31.7 10.86 29.01 10.99 29.01 10.99C29.01 10.99 29.14 8.29 30.88 6.56Z" fill="currentColor" />
            <path d="M40 20L31.88 16.16C30.69 15.59 29.31 15.59 28.12 16.16L23.17 18.5C22.82 17.77 22.22 17.19 21.49 16.85L23.84 11.88C24.41 10.69 24.41 9.31 23.84 8.12L20 0H20.82C21.65 0 22.42 0.42 22.86 1.12L27 7.64C27.92 9.08 27.92 10.92 27 12.36L25.89 14.11L27.64 13C29.08 12.08 30.92 12.08 32.36 13L38.88 17.14C39.58 17.58 40 18.35 40 19.18V20Z" fill="currentColor" />
            <path d="M9.12 33.44C7.39 35.18 4.69 35.31 4.69 35.31C4.69 35.31 4.82 32.62 6.56 30.88C8.3 29.14 10.99 29.01 10.99 29.01C10.99 29.01 10.86 31.71 9.12 33.44Z" fill="currentColor" />
            <path d="M0 20L8.12 23.84C9.31 24.41 10.69 24.41 11.88 23.84L16.83 21.5C17.18 22.23 17.78 22.81 18.51 23.15L16.16 28.12C15.59 29.31 15.59 30.69 16.16 31.88L20 40H19.18C18.35 40 17.58 39.58 17.14 38.88L13 32.36C12.08 30.92 12.08 29.08 13 27.64L14.11 25.89L12.36 27C10.92 27.92 9.08 27.92 7.64 27L1.12 22.86C0.42 22.42 0 21.65 0 20.82V20Z" fill="currentColor" />
          </svg>
        </span>
        <svg ref={badgeRef} className={styles.logoBadge} viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
          <defs>
            <path id={pathId} d="M 60,60 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0" />
          </defs>
          <text className={styles.badgeText}>
            <textPath href={`#${pathId}`} startOffset="0%">
              {badgeText}
            </textPath>
          </text>
        </svg>
      </a>

      <nav className={styles.headerNav} aria-label="Primary navigation">
        <div className={styles.navListMob}>
          <button
            type="button"
            className={styles.menuBtn}
            aria-label={isOpen ? closeMenuAriaLabel : openMenuAriaLabel}
            aria-expanded={isOpen}
            onClick={handleToggle}
          >
            <span className={styles.menuLabel}>{isOpen ? closeLabel : menuLabel}</span>
            <span className={styles.menuIconBox} aria-hidden="true">
              <span
                className={styles.menuDotsLayer}
                style={{ transform: isOpen ? "rotate(-45deg)" : "rotate(180deg)" }}
              >
                <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="5" r="1.5" fill="currentColor" />
                  <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                  <circle cx="12" cy="19" r="1.5" fill="currentColor" />
                </svg>
              </span>
              <span
                className={styles.menuDotsLayer}
                style={{ transform: isOpen ? "rotate(45deg)" : "rotate(180deg)" }}
              >
                <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="5" r="1.5" fill="currentColor" />
                  <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                  <circle cx="12" cy="19" r="1.5" fill="currentColor" />
                </svg>
              </span>
            </span>
          </button>
        </div>

        <div className={styles.navListDesk}>
          <EraRollingLink
            href={primaryLinkHref}
            lines={primaryLinkLines}
            ariaLabel={primaryLinkAriaLabel}
            variant="underline"
            textSize="h6"
            tone={tone}
          />
          {secondaryLinks.length > 0 && <div className={styles.gap24} />}
          {secondaryLinks.map((item, idx) => (
            <React.Fragment key={`${item.label}-${idx}`}>
              {idx > 0 && <div className={styles.gap4} />}
              <EraRollingLink
                href={item.href}
                label={item.label}
                variant="nav"
                textSize="l2"
                tone={tone}
                onClick={item.onClick}
              />
            </React.Fragment>
          ))}
        </div>
      </nav>

      {showScrollRail && (
        <div className={styles.sBarWrap} aria-hidden="true">
          <div ref={sBarRef} className={styles.sBar}>
            <div className={styles.sBarThumb}>
              <div className={styles.sBarLabel}>{String(scrollPct).padStart(2, "0")}</div>
            </div>
            <div className={styles.sBarFill} />
            <div className={styles.sBarTrack} />
          </div>
        </div>
      )}

      {showScrollHint && (
        <div className={styles.sDown} aria-hidden="true">
          <div className={styles.sDownArrow}>
            <svg width="100%" height="100%" viewBox="0 0 48 12" fill="none">
              <path
                d="M7.37 3C7.1 3.55 6.85 4.03 6.61 4.44C6.35 4.85 6.09 5.19 5.85 5.46L45 5.46L45 6.54L5.85 6.54C6.09 6.83 6.35 7.18 6.61 7.59C6.85 8 7.1 8.47 7.37 9L6.45 9C5.35 7.75 4.2 6.83 3 6.23L3 5.77C4.2 5.19 5.35 4.26 6.45 3L7.37 3Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <div className={styles.sDownText}>{scrollHintLabel}</div>
        </div>
      )}
    </header>
  );
}
