"use client";

import { useEffect, useRef, useState } from "react";
import { LogoSlot, type GarcyLogo } from "./slot";
import styles from "./styles.module.css";

export type { GarcyLogo };

export interface GarcyClientLogoWallProps {
  id?: string;
  /** standalone: full-width band; embedded: just the row, positioned by a parent scene. */
  layout?: "standalone" | "embedded";
  logos: GarcyLogo[];
  /** How many logos are on the wall at once; the rest rotate in. */
  visibleCount?: number;
  label?: string;
  /** Periodically swap a random logo for one not on the wall. */
  rotate?: boolean;
  className?: string;
}

export function GarcyClientLogoWall({ id, layout = "standalone", logos, visibleCount = 11, label = "Selected clients", rotate = true, className }: GarcyClientLogoWallProps) {
  const [wall, setWall] = useState(() => logos.slice(0, visibleCount));
  const lastSlot = useRef(-1);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => setWall(logos.slice(0, visibleCount)), [logos, visibleCount]);

  useEffect(() => {
    if (!rotate || logos.length <= visibleCount || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const schedule = () => {
      timer = window.setTimeout(() => {
        if (!document.hidden && rootRef.current?.getClientRects().length) {
          setWall((cur) => {
            const slots = cur.map((_, i) => i).filter((i) => i !== lastSlot.current && rootRef.current?.children[i]?.getClientRects().length);
            const slot = slots[Math.floor(Math.random() * slots.length)];
            const spare = logos.filter((l) => !cur.some((c) => c.src === l.src));
            if (slot === undefined || !spare.length) return cur;
            lastSlot.current = slot;
            const next = [...cur];
            next[slot] = spare[Math.floor(Math.random() * spare.length)];
            return next;
          });
        }
        schedule();
      }, innerWidth < 700 ? 600 + Math.random() * 400 : 950 + Math.random() * 1100);
    };
    schedule();
    return () => window.clearTimeout(timer);
  }, [rotate, logos, visibleCount]);

  const row = (
    <div ref={rootRef} className={[styles.wall, className ?? ""].filter(Boolean).join(" ")} role="group" aria-label={label}>
      {wall.map((logo, i) => (
        <LogoSlot key={i} logo={logo} />
      ))}
    </div>
  );
  if (layout === "embedded") return row;
  return (
    <section id={id} className={styles.band} aria-label={label}>
      {row}
    </section>
  );
}

export default GarcyClientLogoWall;
