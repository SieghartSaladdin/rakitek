"use client";

import { useRef } from "react";
import { ICONS } from "./assets";
import { setupButtonPixels } from "./button-effects";
import { $, reducedMotion } from "./dom";
import { ContactKey } from "./ContactKey";
import { ProfileKey } from "./ProfileKey";
import { SearchKey } from "./SearchKey";
import { useEngine } from "./scope";
import "./defaults.css";
import "./keys.css";

export type GarcyKeycapVariant = "menu" | "search" | "contact";

export interface GarcyKeycapButtonProps {
  /** `menu`: acid-yellow key with a pictogram; `search`: black key with the platform shortcut (Command glyph or "ctrl") and K; `contact`: black mail key. */
  variant?: GarcyKeycapVariant;
  ariaLabel?: string;
  /** Picture on the menu key. */
  imageSrc?: string;
  onClick?: () => void;
  disabled?: boolean;
  /** Hover/focus pixel pulse (white for the menu key, yellow for the others) and the platform shortcut, as in the source. */
  engine?: boolean;
}

const KEYS = { menu: ProfileKey, search: SearchKey, contact: ContactKey };

/** One key of the source header tray (copied from SiteHeader). */
export function GarcyKeycapButton({ variant = "search", ariaLabel = "Open studio search", imageSrc = ICONS.profile, onClick, disabled = false, engine = true }: GarcyKeycapButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  useEngine(ref, (root) => {
    if (!engine) return;
    if (variant === "search") {
      const apple = /Mac|iPhone|iPad|iPod/i.test(navigator.platform);
      $(".shortcut-command", root).hidden = !apple;
      $(".shortcut-control", root).hidden = apple;
    }
    setupButtonPixels(reducedMotion());
  });
  const Key = KEYS[variant];
  return <Key ref={ref} onClick={onClick} experience={disabled} labels={{ key: ariaLabel }} media={{ ...ICONS, profile: imageSrc }} />;
}

export default GarcyKeycapButton;
