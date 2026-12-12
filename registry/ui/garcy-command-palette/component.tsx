"use client";

import { useRef } from "react";
import { ICONS } from "./assets";
import { configureMenu, DEMO_MENU, type GarcyMenuData } from "./configure";
import { reducedMotion } from "./dom";
import { useEngine } from "./scope";
import "./defaults.css";
import "./menu.css";

export type { GarcyMenuData };

export interface GarcyCommandPaletteProps {
  /** Entries, services, studio details, contact copy and the floppy label. */
  data?: GarcyMenuData;
  /** Open the search window on mount (the source opens it for `?open=search`). */
  defaultOpen?: boolean;
  /** A chosen entry; return true when handled in place, otherwise the browser navigates to it. */
  onNavigate?: (href: string) => boolean;
  logo?: { src: string; label: string; href: string };
  menuLabel?: string;
  searchLabel?: string;
  contactLabel?: string;
  /** Mount the copied engine (`studio-menu.ts` with its contact window). */
  engine?: boolean;
}

/**
 * The source's Ctrl/Command K studio search: the header keys that open it, then a glass window that grows from its
 * trigger over a pixel "TV" disruption, filters, keyboard results, the floppy disk and the contact window.
 */
function GarcyCommandPaletteMarkup({
  data = DEMO_MENU,
  defaultOpen = false,
  onNavigate,
  logo = { src: ICONS.logo, label: "varsa studio", href: "#" },
  menuLabel = "Open studio search",
  searchLabel = "Open studio search",
  contactLabel = "Contact the studio",
  engine = true,
}: GarcyCommandPaletteProps) {
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useRef(onNavigate);
  navigate.current = onNavigate;
  useEngine(ref, () => {
    if (!engine) return;
    configureMenu(data);
    let cancelled = false;
    Promise.all([import("./studio-menu"), import("./button-effects")]).then(([{ setupStudioMenu }, { setupButtonPixels }]) => {
      if (cancelled) return;
      const menu = setupStudioMenu({ onNavigate: (href) => navigate.current?.(href) ?? false });
      setupButtonPixels(reducedMotion());
      if (defaultOpen) menu.open();
    });
    return () => { cancelled = true; };
  });
  return (
    <div ref={ref}>
      <header className="site-header">
        <a className="logo" href={logo.href} aria-label={logo.label}>
          <img src={logo.src} alt={logo.label} width={89} height={15} />
        </a>
        <div className="header-actions">
          <button className="profile-button" type="button" disabled aria-label={menuLabel}>
            <img src={ICONS.profile} alt="" width={44} height={45} />
          </button>
          <button className="search-shortcut" type="button" disabled aria-label={searchLabel}>
            <span className="shortcut-label">
              <img className="shortcut-command" src={ICONS.command} alt="" width={11} height={11} />
              <span className="shortcut-control" hidden>ctrl</span>
              <span>K</span>
            </span>
          </button>
          <button className="contact" type="button" disabled aria-label={contactLabel}>
            <img src={ICONS.contact} alt="" width={46} height={46} />
          </button>
        </div>
      </header>
    </div>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyCommandPalette(props: GarcyCommandPaletteProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyCommandPaletteMarkup {...props} />
    </div>
  );
}

export default GarcyCommandPalette;
