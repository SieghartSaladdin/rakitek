"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { GarcyPersonChip } from "@registry/ui/garcy-person-chip/component";
import styles from "./styles.module.css";

export interface GarcyTestimonialPerson {
  name: string;
  role?: string;
  company?: string;
  avatarSrc?: string;
}

export interface GarcyTestimonialCardProps {
  /** quote: glass card with headline, quote and tags; video: muted looping clip with a play chip. */
  kind?: "quote" | "video";
  headline?: string;
  quote?: string;
  tags?: string[];
  person: GarcyTestimonialPerson;
  loopSrc?: string;
  posterSrc?: string;
  /** Full-length video opened in a fullscreen dialog when the play chip is pressed. */
  fullVideoSrc?: string;
  onPlay?: () => void;
  playLabel?: string;
  closeLabel?: string;
  as?: "article" | "div";
  style?: CSSProperties;
  className?: string;
}

export function GarcyTestimonialCard({
  kind = "quote",
  headline,
  quote,
  tags = [],
  person,
  loopSrc,
  posterSrc,
  fullVideoSrc,
  onPlay,
  playLabel,
  closeLabel = "Close",
  as = "article",
  style,
  className,
}: GarcyTestimonialCardProps) {
  const Tag = as;
  const loopRef = useRef<HTMLVideoElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const video = loopRef.current;
    if (!video) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !reduced.matches) video.play().catch(() => undefined);
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [loopSrc]);

  const play = () => {
    if (onPlay) return onPlay();
    const dialog = dialogRef.current;
    if (!dialog || !fullVideoSrc) return;
    dialog.showModal();
    dialog.querySelector("video")?.play().catch(() => undefined);
  };
  const close = () => {
    const dialog = dialogRef.current;
    dialog?.querySelector("video")?.pause();
    dialog?.close();
  };

  if (kind === "video") {
    return (
      <Tag className={[styles.card, styles.video, className ?? ""].filter(Boolean).join(" ")} style={style}>
        {(loopSrc || posterSrc) && <video ref={loopRef} className={styles.loop} src={loopSrc || undefined} poster={posterSrc} muted loop playsInline preload="none" aria-hidden="true" />}
        <div className={styles.dither} aria-hidden="true" />
        <GarcyPersonChip
          kind="play"
          className={styles.person}
          name={person.name}
          role={person.role}
          company={person.company}
          playLabel={playLabel ?? person.name}
          onPlay={play}
        />
        {fullVideoSrc && !onPlay && (
          <dialog ref={dialogRef} className={styles.dialog} aria-label={playLabel ?? person.name} onClose={close}>
            <button type="button" className={styles.close} onClick={close}>
              <span aria-hidden="true">{"×"}</span> <span>{closeLabel}</span>
            </button>
            <video className={styles.player} src={fullVideoSrc} controls playsInline preload="none" />
          </dialog>
        )}
      </Tag>
    );
  }
  return (
    <Tag className={[styles.card, styles.quote, className ?? ""].filter(Boolean).join(" ")} style={style}>
      <div className={styles.copy}>
        {headline && <h3 className={styles.headline}>{headline}</h3>}
        {quote && <blockquote className={styles.text}>{quote}</blockquote>}
      </div>
      <GarcyPersonChip kind="avatar" className={styles.person} name={person.name} role={person.role} company={person.company} avatarSrc={person.avatarSrc} />
      {tags.length > 0 && (
        <p className={styles.tags}>
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </p>
      )}
    </Tag>
  );
}

export default GarcyTestimonialCard;
