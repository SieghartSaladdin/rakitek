"use client";

import { useRef } from "react";
import { ICONS } from "./assets";
import { setupButtonPixels } from "./button-effects";
import { $, reducedMotion } from "./dom";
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

const CLASS: Record<GarcyKeycapVariant, string> = { menu: "profile-button", search: "search-shortcut", contact: "contact" };

/** One key of the source header tray. */
function GarcyKeycapButtonMarkup({ variant = "search", ariaLabel = "Open studio search", imageSrc = ICONS.profile, onClick, disabled = false, engine = true }: GarcyKeycapButtonProps) {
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
  return (
    <button ref={ref} className={CLASS[variant]} type="button" aria-label={ariaLabel} onClick={onClick} disabled={disabled}>
      {variant === "menu" && <img src={imageSrc} alt="" width={44} height={45} />}
      {variant === "search" && (
        <span className="shortcut-label">
          <img className="shortcut-command" src={ICONS.command} alt="" width={11} height={11} />
          <span className="shortcut-control" hidden>ctrl</span>
          <span>K</span>
        </span>
      )}
      {variant === "contact" && <img src={ICONS.contact} alt="" width={46} height={46} />}
    </button>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyKeycapButton(props: GarcyKeycapButtonProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyKeycapButtonMarkup {...props} />
    </div>
  );
}

export default GarcyKeycapButton;
