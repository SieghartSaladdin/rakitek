"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GarcyContinueArrow } from "@registry/ui/garcy-continue-arrow/component";
import { GarcyNotificationCard } from "@registry/ui/garcy-notification-card/component";
import { arrive, drop } from "./motion";
import styles from "./styles.module.css";

export interface GarcyStackMessage {
  sender: string;
  text: string;
  avatarSrc?: string;
  timestamp?: string;
}

export interface GarcyNotificationStackProps {
  id?: string;
  layout?: "standalone" | "scene";
  /** Screen-reader heading of the scene. */
  title: string;
  messages: GarcyStackMessage[];
  videoSrc?: string;
  posterSrc?: string;
  /** Start delivering when the section scrolls into view (or immediately with "mount"). */
  start?: "visible" | "mount";
  firstDelayMs?: number;
  intervalMs?: number;
  cardGap?: number;
  arrivingLabel?: string;
  readyLabel?: string;
  continueLabel?: string;
  showContinue?: boolean;
  /** Called after the cards drop away. */
  onContinue?: () => void;
}

const CARD_HEIGHT = 103.142;

export function GarcyNotificationStack({
  id,
  layout = "standalone",
  title,
  messages,
  videoSrc,
  posterSrc,
  start = "visible",
  firstDelayMs = 1000,
  intervalMs = 1900,
  cardGap = 12,
  arrivingLabel = "Notifications arriving",
  readyLabel = "Continue. Hover or focus to fan out the messages.",
  continueLabel = "Continue",
  showContinue = true,
  onContinue,
}: GarcyNotificationStackProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [started, setStarted] = useState(start === "mount");
  const [count, setCount] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const ready = count === messages.length && count > 0;

  useEffect(() => {
    if (started || !rootRef.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStarted(true);
        observer.disconnect();
      }
    });
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const timers = messages.map((_, i) => window.setTimeout(() => setCount(i + 1), firstDelayMs + i * intervalMs));
    return () => timers.forEach(clearTimeout);
  }, [started, messages, firstDelayMs, intervalMs]);

  useEffect(() => {
    if (count > 0) arrive(cardRefs.current[count - 1]);
  }, [count]);

  const proceed = useCallback(async () => {
    if (!ready || leaving) return;
    setLeaving(true);
    setExpanded(false);
    await drop(cardRefs.current.slice(0, count));
    onContinue?.();
  }, [ready, leaving, count, onContinue]);

  const reach = ((count - 1) * (CARD_HEIGHT + cardGap)) / 2;
  return (
    <section
      ref={rootRef}
      id={id}
      className={[styles.opening, styles[layout], started ? styles.started : ""].filter(Boolean).join(" ")}
      aria-label={title}
    >
      <h2 className={styles.srOnly}>{title}</h2>
      {(videoSrc || posterSrc) && <video className={styles.reel} src={videoSrc} poster={posterSrc} muted loop playsInline autoPlay={Boolean(videoSrc)} preload="metadata" aria-hidden="true" />}
      <div className={styles.shade} aria-hidden="true" />
      <div className={styles.dither} aria-hidden="true" />
      <div className={styles.reveal} aria-hidden="true" />
      <div
        className={styles.stack}
        role="button"
        tabIndex={leaving ? -1 : 0}
        aria-label={ready ? readyLabel : arrivingLabel}
        aria-expanded={expanded}
        aria-disabled={!ready}
        data-ready={ready}
        data-expanded={expanded}
        style={{ ["--fan-reach" as string]: `${reach}px` }}
        onPointerEnter={(e) => e.pointerType === "mouse" && ready && !leaving && setExpanded(true)}
        onPointerLeave={() => setExpanded(false)}
        onFocus={() => ready && !leaving && setExpanded(true)}
        onBlur={() => setExpanded(false)}
        onClick={() => void proceed()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            void proceed();
          }
        }}
      >
        <ol className={styles.list} aria-label={arrivingLabel}>
          {messages.slice(0, count).map((m, index) => {
            const depth = count - 1 - index;
            const y = expanded ? (depth - (count - 1) / 2) * (CARD_HEIGHT + cardGap) : depth * 13.5;
            const scale = expanded ? 1 : 1 - Math.min(depth, 3) * 0.055;
            return (
              <GarcyNotificationCard
                key={`${m.sender}-${index}`}
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
                as="li"
                className={styles.card}
                sender={m.sender}
                message={m.text}
                timestamp={m.timestamp}
                avatarSrc={m.avatarSrc}
                depth={depth}
                expanded={expanded}
                style={{ zIndex: 10 - depth, transform: `translate3d(0, ${y}px, 0) scale(${scale})` }}
              />
            );
          })}
        </ol>
      </div>
      <p className={styles.srOnly} role="status" aria-live="polite" aria-atomic="true">
        {count > 0 ? `${messages[count - 1].sender}: ${messages[count - 1].text}` : ""}
      </p>
      {showContinue && (
        <div className={styles.continue}>
          <GarcyContinueArrow ready={ready && !leaving} ariaLabel={continueLabel} onClick={() => void proceed()} />
        </div>
      )}
    </section>
  );
}

export default GarcyNotificationStack;
