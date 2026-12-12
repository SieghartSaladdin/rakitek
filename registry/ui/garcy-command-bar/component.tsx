"use client";

import { useRef } from "react";
import { ICONS } from "./assets";
import { setupButtonPixels } from "./button-effects";
import { $, reducedMotion } from "./dom";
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

/** The source header tray: frosted glass holding the menu key, the search shortcut key and the contact key. */
function GarcyCommandBarMarkup({ onMenu, onSearch, onContact, menuLabel = "Studio navigation", searchLabel = "Open studio search", contactLabel = "Contact the studio", menuImageSrc = ICONS.profile, shortcut = true, engine = true }: GarcyCommandBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const search = useRef(onSearch);
  search.current = onSearch;
  useEngine(ref, (root) => {
    if (!engine) return;
    const apple = /Mac|iPhone|iPad|iPod/i.test(navigator.platform);
    const legend = root.querySelector(".search-shortcut");
    if (legend) {
      $(".shortcut-command", legend).hidden = !apple;
      $(".shortcut-control", legend).hidden = apple;
    }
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
  return (
    <div ref={ref} className="header-actions">
      {onMenu && (
        <button className="profile-button" type="button" aria-label={menuLabel} onClick={onMenu}>
          <img src={menuImageSrc} alt="" width={44} height={45} />
        </button>
      )}
      {onSearch && (
        <button className="search-shortcut" type="button" aria-label={searchLabel} onClick={onSearch}>
          <span className="shortcut-label">
            <img className="shortcut-command" src={ICONS.command} alt="" width={11} height={11} />
            <span className="shortcut-control" hidden>ctrl</span>
            <span>K</span>
          </span>
        </button>
      )}
      {onContact && (
        <button className="contact" type="button" aria-label={contactLabel} onClick={onContact}>
          <img src={ICONS.contact} alt="" width={46} height={46} />
        </button>
      )}
    </div>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyCommandBar(props: GarcyCommandBarProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyCommandBarMarkup {...props} />
    </div>
  );
}

export default GarcyCommandBar;
