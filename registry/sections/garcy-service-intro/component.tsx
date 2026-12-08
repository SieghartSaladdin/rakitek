"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./styles.module.css";

export interface GarcyServiceIntroProps {
  id?: string;
  eyebrow?: string;
  /** Lead copy; blank lines become paragraph gaps. */
  lead: string;
  /** Headline; *word* renders as the italic accent. */
  headline: string;
  headingLevel?: "h1" | "h2";
  /** Fade the lead and headline in when they scroll into view. */
  reveal?: boolean;
}

export function GarcyServiceIntro({ id, eyebrow, lead, headline, headingLevel = "h1", reveal = true }: GarcyServiceIntroProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [ready, setReady] = useState(!reveal);
  useEffect(() => {
    if (ready || !ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setReady(true);
        observer.disconnect();
      }
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ready]);
  const Heading = headingLevel;
  return (
    <section ref={ref} id={id} className={`${styles.intro} ${ready ? styles.ready : ""}`}>
      <div className={styles.lead}>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <p className={styles.text}>{lead}</p>
      </div>
      <Heading className={styles.headline}>
        {headline.split(/(\*[^*]+\*)/).map((part, i) => (part.startsWith("*") ? <em key={i}>{part.slice(1, -1)}</em> : part))}
      </Heading>
    </section>
  );
}

export default GarcyServiceIntro;
