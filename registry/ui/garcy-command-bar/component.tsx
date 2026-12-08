"use client";

import { useEffect, type MouseEventHandler } from "react";
import { GarcyKeycapButton } from "@registry/ui/garcy-keycap-button/component";
import styles from "./styles.module.css";

export interface GarcyCommandBarProps {
  groupLabel?: string;
  menuLabel?: string;
  searchLabel?: string;
  contactLabel?: string;
  onMenu?: MouseEventHandler<HTMLElement>;
  onSearch?: () => void;
  onContact?: MouseEventHandler<HTMLElement>;
  menuHref?: string;
  contactHref?: string;
  showMenuKey?: boolean;
  showSearchKey?: boolean;
  showContactKey?: boolean;
  /** Ctrl/Command + K calls onSearch while the bar is mounted. */
  enableShortcut?: boolean;
  shortcutKey?: string;
  ctrlLabel?: string;
  className?: string;
}

export function GarcyCommandBar({
  groupLabel = "Quick actions",
  menuLabel = "Open studio navigation",
  searchLabel = "Open search",
  contactLabel = "Contact us",
  onMenu,
  onSearch,
  onContact,
  menuHref,
  contactHref = "#contact",
  showMenuKey = true,
  showSearchKey = true,
  showContactKey = true,
  enableShortcut = true,
  shortcutKey = "K",
  ctrlLabel = "ctrl",
  className,
}: GarcyCommandBarProps) {
  useEffect(() => {
    if (!enableShortcut || !onSearch) return;
    const apple = /Mac|iPhone|iPad|iPod/i.test(navigator.platform);
    const handler = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== shortcutKey.toLowerCase() || event.altKey || event.shiftKey) return;
      if (!(apple ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey)) return;
      if (document.querySelector("dialog[open]")) return;
      event.preventDefault();
      if (!event.repeat) onSearch();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [enableShortcut, onSearch, shortcutKey]);

  return (
    <div className={[styles.bar, className ?? ""].filter(Boolean).join(" ")} role="group" aria-label={groupLabel}>
      {showMenuKey && <GarcyKeycapButton variant="accent" glyph="smile" ariaLabel={menuLabel} href={menuHref} onClick={onMenu} />}
      {showSearchKey && (
        <GarcyKeycapButton
          variant="shortcut"
          keyLabel={shortcutKey}
          ctrlLabel={ctrlLabel}
          ariaLabel={searchLabel}
          onClick={onSearch ? () => onSearch() : undefined}
        />
      )}
      {showContactKey && <GarcyKeycapButton variant="icon" glyph="mail" ariaLabel={contactLabel} href={onContact ? undefined : contactHref} onClick={onContact} />}
    </div>
  );
}

export default GarcyCommandBar;
