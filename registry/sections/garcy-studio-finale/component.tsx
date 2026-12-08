"use client";

import { useEffect, useRef, useState } from "react";
import { SpinMark } from "./mark";
import { revealCards } from "./pixel-cards";
import styles from "./styles.module.css";

export interface GarcyTeamMember {
  imageSrc: string;
  alt: string;
  role?: string;
  name?: string;
  href?: string;
  email?: string;
}

export interface GarcyStudioFinaleProps {
  id?: string;
  layout?: "standalone" | "scene";
  ariaLabel?: string;
  /** Closing paragraphs; the last one is set in full white. */
  copy: string[];
  /** Title lines; *word* in the last line renders as the italic accent. */
  titleLines: string[];
  markText?: string;
  markGlyph?: string;
  markLabel?: string;
  showMark?: boolean;
  studioName: string;
  addressLines?: string[];
  copyright?: string;
  team?: GarcyTeamMember[];
  showTeam?: boolean;
  teamLabel?: string;
}

function TitleLine({ line }: { line: string }) {
  const parts = line.split(/(\*[^*]+\*)/);
  return (
    <>
      {parts.map((part, i) => (part.startsWith("*") ? <em key={i}>{part.slice(1, -1)}</em> : part))}
    </>
  );
}

export function GarcyStudioFinale({
  id,
  layout = "standalone",
  ariaLabel = "Studio",
  copy,
  titleLines,
  markText = "Joy through design",
  markGlyph = "*",
  markLabel = "Joy through design",
  showMark = true,
  studioName,
  addressLines = [],
  copyright,
  team = [],
  showTeam = true,
  teamLabel = "Meet the studio. Swipe or use arrow keys.",
}: GarcyStudioFinaleProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    let stop = () => undefined as void;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setStage(1);
      timers.push(window.setTimeout(() => setStage(2), reduced ? 0 : 1200), window.setTimeout(() => setStage(3), reduced ? 0 : 3500));
      stop = revealCards([...(trackRef.current?.children ?? [])] as HTMLElement[], reduced);
    });
    observer.observe(root);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      stop();
    };
  }, []);

  return (
    <section ref={rootRef} id={id} className={[styles.finale, styles[layout], stage >= 2 ? styles.titleReady : "", stage >= 3 ? styles.markReady : ""].filter(Boolean).join(" ")} aria-label={ariaLabel}>
      <div className={styles.copy}>
        {copy.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
      <h2 className={styles.title}>
        {titleLines.map((line, i) => (
          <span key={line}>
            {i > 0 && <br />}
            <TitleLine line={line} />
          </span>
        ))}
      </h2>
      {showMark && <SpinMark text={markText} glyph={markGlyph} label={markLabel} />}
      <address className={styles.address}>
        <strong>{studioName}</strong>
        {addressLines.map((line) => (
          <span key={line}>
            <br />
            {line}
          </span>
        ))}
      </address>
      {copyright && <p className={styles.copyright}>{copyright}</p>}
      {showTeam && team.length > 0 && (
        <div className={styles.strip} tabIndex={0} aria-label={teamLabel}>
          <div ref={trackRef} className={styles.track}>
            {team.map((member, i) => (
              <article className={styles.card} key={`${member.imageSrc}-${i}`}>
                <img src={member.imageSrc} alt={member.alt} loading="lazy" width={282} height={361} draggable={false} />
                {member.role && (
                  <p className={styles.label}>
                    {member.role}
                    {member.name && (member.href ? <a href={member.href}>{member.name}</a> : <span>{member.name}</span>)}
                    {member.email && <a href={`mailto:${member.email}`}>{member.email}</a>}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default GarcyStudioFinale;
