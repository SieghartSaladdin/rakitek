"use client";

import { useLayoutEffect, useRef, type MouseEvent } from "react";
import { ICONS } from "./assets";
import { setupButtonPixels } from "./button-effects";
import { $, reducedMotion } from "./dom";
import { HeaderActions } from "./HeaderActions";
import { useEngine } from "./scope";
import "./defaults.css";
import "./keys.css";

export interface GarcyCommandBarProps {
  /** Each key shows only when its handler is set (the source tray has all three). */
  onMenu?: () => void;
  onSearch?: () => void;
  onContact?: () => void;
  menuLabel?: string;
  searchLabel?: string;
  contactLabel?: string;
  menuImageSrc?: string;
  /** Global Ctrl/Command+K opens search, like the source menu. */
  shortcut?: boolean;
  /** Pixel pulse and platform shortcut legend from the source engine. */
  engine?: boolean;
}

/** The source header tray (copied from SiteHeader): frosted glass holding the menu key, the search shortcut key and the contact key. */
export function GarcyCommandBar({ onMenu, onSearch, onContact, menuLabel = "Studio navigation", searchLabel = "Open studio search", contactLabel = "Contact the studio", menuImageSrc = ICONS.profile, shortcut = true, engine = true }: GarcyCommandBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const search = useRef(onSearch);
  search.current = onSearch;
  useLayoutEffect(() => {
    ref.current?.querySelector<HTMLElement>(".profile-button")?.toggleAttribute("hidden", !onMenu);
    ref.current?.querySelector<HTMLElement>(".search-shortcut")?.toggleAttribute("hidden", !onSearch);
    ref.current?.querySelector<HTMLElement>(".contact")?.toggleAttribute("hidden", !onContact);
  }, [onMenu, onSearch, onContact]);
  useEngine(ref, (root) => {
    if (!engine) return;
    const apple = /Mac|iPhone|iPad|iPod/i.test(navigator.platform);
    $(".shortcut-command", root).hidden = !apple;
    $(".shortcut-control", root).hidden = apple;
    setupButtonPixels(reducedMotion());
    if (!shortcut) return;
    const key = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || event.altKey || event.shiftKey || !(apple ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey)) return;
      if (!search.current || document.querySelector("dialog[open]")) return;
      event.preventDefault();
      search.current();
    };
    window.addEventListener("keydown", key, { capture: true });
    return () => window.removeEventListener("keydown", key, { capture: true });
  });
  const click = (event: MouseEvent<HTMLElement>) => {
    const target = event.target as Element;
    if (target.closest(".profile-button")) onMenu?.();
    else if (target.closest(".search-shortcut")) onSearch?.();
    else if (target.closest(".contact")) onContact?.();
  };
  return <HeaderActions ref={ref} onClick={click} labels={{ menu: menuLabel, search: searchLabel, contact: contactLabel }} media={{ ...ICONS, profile: menuImageSrc }} />;
}

export default GarcyCommandBar;
