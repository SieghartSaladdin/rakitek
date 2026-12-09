"use client";

import { useEffect, useRef, useState } from "react";
import { SpinMark } from "./mark";
import { pixelRevealWords } from "@registry/ui/garcy-pixel-headline/component";
import { draggableStrip, revealCards } from "./pixel-cards";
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
  /** Stage timings in ms after the scene starts: title, spinning mark, team cards. */
  titleAtMs?: number;
  markAtMs?: number;
  teamAtMs?: number;
}

/** Every word becomes a span so the pixel reveal can follow the real wrapping. */
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\s+)/).map((token, i) =>
        token.trim() ? (
          <span key={i} data-pixel-word="">
            {token}
          </span>
        ) : (
          token
        ),
      )}
    </>
  );
}

function TitleLine({ line }: { line: string }) {
  const parts = line.split(/(\*[^*]+\*)/);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("*") ? (
          <em key={i}>
            <Words text={part.slice(1, -1)} />
          </em>
        ) : (
          <Words key={i} text={part} />
        ),
      )}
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
  titleAtMs = 1600,
  markAtMs = 3500,
  teamAtMs = 3900,
}: GarcyStudioFinaleProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [stage, setStage] = useState(0);

  useEffect(() => (stripRef.current ? draggableStrip(stripRef.current) : undefined), []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    const cleanups: (() => void)[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, reduced ? 0 : ms));
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setStage(1);
      if (copyRef.current) cleanups.push(pixelRevealWords(copyRef.current, { duration: 1000, stagger: 90, reduced }));
      later(() => {
        setStage(2);
        if (titleRef.current) cleanups.push(pixelRevealWords(titleRef.current, { duration: 1800, reduced }));
      }, titleAtMs);
      later(() => setStage(3), markAtMs);
      later(() => cleanups.push(revealCards([...(trackRef.current?.children ?? [])] as HTMLElement[], reduced)), teamAtMs);
    });
    observer.observe(root);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      cleanups.forEach((fn) => fn());
    };
  }, [titleAtMs, markAtMs, teamAtMs]);

  return (
    <section ref={rootRef} id={id} className={[styles.finale, styles[layout], stage >= 2 ? styles.titleReady : "", stage >= 3 ? styles.markReady : ""].filter(Boolean).join(" ")} aria-label={ariaLabel}>
      <div ref={copyRef} className={styles.copy}>
        {copy.map((text) => (
          <p key={text}>
            <Words text={text} />
          </p>
        ))}
      </div>
      <h2 ref={titleRef} className={styles.title}>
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
        <div ref={stripRef} className={styles.strip} tabIndex={0} aria-label={teamLabel}>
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
