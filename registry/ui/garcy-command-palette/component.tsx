"use client";

import { useRef } from "react";
import { ICONS } from "./assets";
import { configureMenu, DEMO_MENU, type GarcyMenuData } from "./configure";
import { $, reducedMotion } from "./dom";
import { useEngine } from "./scope";
import { SiteHeader } from "./SiteHeader";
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
 * The source's Ctrl/Command K studio search: the header keys that open it (copied SiteHeader), then a glass window that
 * grows from its trigger over a pixel "TV" disruption, filters, keyboard results, the floppy disk and the contact window.
 */
export function GarcyCommandPalette({
  data = DEMO_MENU,
  defaultOpen = false,
  onNavigate,
  logo = { src: ICONS.logo, label: "varsa studio", href: "#" },
  menuLabel = "Open studio search",
  searchLabel = "Open studio search",
  contactLabel = "Contact the studio",
  engine = true,
}: GarcyCommandPaletteProps) {
  const ref = useRef<HTMLElement>(null);
  const navigate = useRef(onNavigate);
  navigate.current = onNavigate;
  // The menu and contact dialogs are appended next to the header, like the source appends them to the body.
  useEngine(ref, () => {
    if (!engine) return;
    configureMenu(data);
    let cancelled = false;
    Promise.all([import("./studio-menu"), import("./button-effects")]).then(([{ setupStudioMenu }, { setupButtonPixels }]) => {
      if (cancelled) return;
      // The source orchestrator wakes the header once the studio is entered.
      $(".site-header").inert = false;
      const menu = setupStudioMenu({ onNavigate: (href) => navigate.current?.(href) ?? false });
      setupButtonPixels(reducedMotion());
      if (defaultOpen) menu.open();
    });
    return () => { cancelled = true; };
  }, "parent");
  return <SiteHeader ref={ref} experience labels={{ logo: logo.label, logoHref: logo.href, menu: menuLabel, search: searchLabel, contact: contactLabel }} media={{ logo: logo.src, profile: ICONS.profile, command: ICONS.command, contact: ICONS.contact }} />;
}

export default GarcyCommandPalette;
