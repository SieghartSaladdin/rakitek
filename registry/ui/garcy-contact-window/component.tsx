"use client";

import { useEffect, useRef } from "react";
import { ICONS } from "./assets";
import { configureMenu, DEMO_MENU, type GarcyMenuData } from "./configure";
import { ContactKey } from "./ContactKey";
import { useEngine } from "./scope";
import "./defaults.css";
import "./contact.css";

export type { GarcyMenuData };

export interface GarcyContactWindowProps {
  /** Services with their budgets, studio details and the window copy (shared with the studio search). */
  data?: GarcyMenuData;
  /** Controlled: open shows the window (with the source's pixel disruption), false closes it. */
  open?: boolean;
  onClose?: () => void;
  /** The header contact key that opens the window (the source's trigger). */
  contactLabel?: string;
  /** Mount the copied engine (`contact.ts`). */
  engine?: boolean;
}

/** The source's five-step "Let’s talk" window: details, service, budget slider, note, then a pixel-resolving check. Opens from its copied header contact key. */
export function GarcyContactWindow({ data = DEMO_MENU, open = false, onClose, contactLabel = "Contact the studio", engine = true }: GarcyContactWindowProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const modal = useRef<{ open: () => void; close: () => void } | null>(null);
  const closed = useRef(onClose);
  closed.current = onClose;
  const wanted = useRef(open);
  wanted.current = open;
  // The window is appended next to the key, like the source appends it to the body.
  useEngine(ref, (root) => {
    if (!engine) return;
    configureMenu(data);
    let cancelled = false;
    import("./contact").then(({ setupContact }) => {
      if (cancelled) return;
      modal.current = setupContact();
      root.querySelector("dialog.contact-modal")?.addEventListener("close", () => closed.current?.());
      if (wanted.current) modal.current.open();
    });
    return () => { cancelled = true; modal.current?.close(); };
  }, "parent");
  useEffect(() => {
    if (open) modal.current?.open();
    else modal.current?.close();
  }, [open]);
  return <ContactKey ref={ref} labels={{ key: contactLabel }} media={ICONS} />;
}

export default GarcyContactWindow;
