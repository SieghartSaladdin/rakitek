"use client";

import { useEffect, useRef } from "react";
import { configureMenu, DEMO_MENU, type GarcyMenuData } from "./configure";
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
  /** Mount the copied engine (`contact.ts`). */
  engine?: boolean;
}

/** The source's five-step "Let’s talk" window: details, service, budget slider, note, then a pixel-resolving check. */
function GarcyContactWindowMarkup({ data = DEMO_MENU, open = false, onClose, engine = true }: GarcyContactWindowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const modal = useRef<{ open: () => void; close: () => void } | null>(null);
  const closed = useRef(onClose);
  closed.current = onClose;
  const wanted = useRef(open);
  wanted.current = open;

  useEngine(ref, (root) => {
    if (!engine) return;
    configureMenu(data);
    let cancelled = false;
    import("./contact").then(({ setupContact }) => {
      if (cancelled) return;
      modal.current = setupContact();
      root.querySelector("dialog")?.addEventListener("close", () => closed.current?.());
      if (wanted.current) modal.current.open();
    });
    return () => { cancelled = true; modal.current?.close(); };
  });

  useEffect(() => {
    if (open) modal.current?.open();
    else modal.current?.close();
  }, [open]);

  return <div ref={ref} />;
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyContactWindow(props: GarcyContactWindowProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyContactWindowMarkup {...props} />
    </div>
  );
}

export default GarcyContactWindow;
