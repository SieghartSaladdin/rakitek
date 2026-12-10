"use client";

import { useEffect, useRef, useState } from "react";
import { GarcyTestimonialCard, type GarcyTestimonialCardProps } from "@registry/ui/garcy-testimonial-card/component";
import { dragCarousel } from "./carousel";
import styles from "./styles.module.css";

export type GarcyRailItem = Omit<GarcyTestimonialCardProps, "as" | "style" | "className">;

export interface GarcyTestimonialRailProps {
  id?: string;
  /** standalone: own rounded band; embedded: only the rail, positioned by a parent scene. */
  layout?: "standalone" | "embedded";
  items: GarcyRailItem[];
  label?: string;
  /** First cards sweep in from the right when the rail scrolls into view; false leaves card motion to the parent scene. */
  entrance?: boolean;
  className?: string;
}

export function GarcyTestimonialRail({
  id,
  layout = "standalone",
  items,
  label = "Client testimonials. Drag or use left and right arrows.",
  entrance = true,
  className,
}: GarcyTestimonialRailProps) {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(!entrance);

  useEffect(() => (railRef.current ? dragCarousel(railRef.current) : undefined), []);

  useEffect(() => {
    const rail = railRef.current;
    if (shown || !rail) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true);
        observer.disconnect();
      }
    });
    observer.observe(rail);
    return () => observer.disconnect();
  }, [shown]);

  const rail = (
    <div
      ref={railRef}
      className={[styles.rail, shown ? styles.shown : "", entrance ? "" : styles.driven, className ?? ""].filter(Boolean).join(" ")}
      tabIndex={0}
      role="region"
      aria-label={label}
    >
      <div className={styles.track}>
        {items.map((item, i) => (
          <GarcyTestimonialCard key={`${item.person.name}-${i}`} {...item} className={styles.card} style={{ ["--i" as string]: Math.min(i, 4) }} />
        ))}
      </div>
    </div>
  );
  if (layout === "embedded") return rail;
  return (
    <section id={id} className={styles.band} aria-label={label}>
      {rail}
    </section>
  );
}

export default GarcyTestimonialRail;
