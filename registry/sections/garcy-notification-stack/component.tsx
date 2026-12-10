"use client";

import { useCallback, useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { GarcyContinueArrow } from "@registry/ui/garcy-continue-arrow/component";
import { GarcyNotificationCard } from "@registry/ui/garcy-notification-card/component";
import { arrive, deliveryClock, drop, dropScreen, revealReel } from "./motion";
import styles from "./styles.module.css";

export interface GarcyStackMessage {
  sender: string;
  text: string;
  avatarSrc?: string;
  timestamp?: string;
}

/** Lets a host drive the scene from its own gestures (wheel, swipe, keys). */
export interface GarcyNotificationStackHandle {
  /** Same as clicking the stack: drop the cards (and the screen) away, then call onContinue. */
  proceed: () => void;
  isReady: () => boolean;
}

export interface GarcyNotificationStackProps {
  ref?: Ref<GarcyNotificationStackHandle>;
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
  /** Pause after the last card lands before the stack becomes clickable. */
  settleMs?: number;
  /** Image held over the reel until its first video frame paints, then faded away. */
  revealImageSrc?: string;
  revealFadeMs?: number;
  /** After the cards fall, the whole screen drops below the stage. */
  exitDrop?: boolean;
  /** Stops the delivery clock (e.g. while a dialog is open). */
  paused?: boolean;
  /** Touch: the first tap fans the stack out, the next tap continues. */
  pinnedLabel?: string;
  /** Called after the cards drop away. */
  onContinue?: () => void;
  onReady?: () => void;
}

const CARD_HEIGHT = 103.142;

export function GarcyNotificationStack({
  ref,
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
  settleMs = 600,
  revealImageSrc,
  revealFadeMs = 1400,
  exitDrop = true,
  paused = false,
  pinnedLabel = "Messages expanded. Tap a message to continue.",
  onContinue,
  onReady,
}: GarcyNotificationStackProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const revealRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  const readyRef = useRef(onReady);
  readyRef.current = onReady;
  const touchRef = useRef(false);
  const [started, setStarted] = useState(start === "mount");
  const [count, setCount] = useState(0);
  const [settled, setSettled] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const ready = settled && count > 0;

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
    if (!started || !messages.length) return;
    const stopReveal = revealRef.current ? revealReel(revealRef.current, videoRef.current, revealFadeMs) : () => undefined;
    const stopClock = deliveryClock(messages.length, firstDelayMs, intervalMs, settleMs, () => !pausedRef.current, setCount, () => {
      setSettled(true);
      readyRef.current?.();
    });
    return () => {
      stopReveal();
      stopClock();
    };
  }, [started, messages, firstDelayMs, intervalMs, settleMs, revealFadeMs]);

  useEffect(() => {
    if (count > 0) arrive(cardRefs.current[count - 1]);
  }, [count]);

  const proceed = useCallback(async () => {
    if (!ready || leaving) return;
    setLeaving(true);
    const cards = drop(cardRefs.current.slice(0, count));
    const screen = exitDrop && rootRef.current ? dropScreen(rootRef.current) : Promise.resolve();
    await Promise.all([cards, screen]);
    onContinue?.();
  }, [ready, leaving, count, exitDrop, onContinue]);
  useImperativeHandle(ref, () => ({ proceed: () => void proceed(), isReady: () => ready && !leaving }), [proceed, ready, leaving]);

  const reach = ((count - 1) * (CARD_HEIGHT + cardGap)) / 2;
  return (
    <section
      ref={rootRef}
      id={id}
      className={[styles.opening, styles[layout], started ? styles.started : ""].filter(Boolean).join(" ")}
      aria-label={title}
    >
      <h2 className={styles.srOnly}>{title}</h2>
      {(videoSrc || posterSrc) && <video ref={videoRef} className={styles.reel} src={videoSrc} poster={posterSrc} muted loop playsInline autoPlay={Boolean(videoSrc)} preload="metadata" aria-hidden="true" />}
      <div className={styles.shade} aria-hidden="true" />
      <div className={styles.dither} aria-hidden="true" />
      <div
        ref={revealRef}
        className={styles.reveal}
        aria-hidden="true"
        style={revealImageSrc ? { background: `url("${revealImageSrc}") var(--focal, 50%) center / cover` } : undefined}
      />
      <div
        className={styles.stack}
        role="button"
        tabIndex={leaving ? -1 : 0}
        aria-label={pinned ? pinnedLabel : ready ? readyLabel : arrivingLabel}
        aria-expanded={expanded}
        aria-disabled={!ready}
        data-ready={ready}
        data-expanded={expanded}
        style={{ ["--fan-reach" as string]: `${reach}px` }}
        onPointerEnter={(e) => e.pointerType === "mouse" && ready && !leaving && setExpanded(true)}
        onPointerLeave={(e) => !pinned && document.activeElement !== e.currentTarget && !leaving && setExpanded(false)}
        onPointerDown={(e) => (touchRef.current = e.pointerType === "touch")}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && ready && !leaving && setExpanded(true)}
        onBlur={() => {
          setPinned(false);
          if (!leaving) setExpanded(false);
        }}
        onClick={(e) => {
          if (!ready || leaving || !(e.target as Element).closest("li")) return;
          const touch = touchRef.current || matchMedia("(hover: none), (max-width: 520px)").matches;
          if (touch && !pinned) {
            setPinned(true);
            setExpanded(true);
            return;
          }
          void proceed();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            void proceed();
          }
          if (e.key === "Escape") {
            setPinned(false);
            setExpanded(false);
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
          <GarcyContinueArrow ready={ready} ariaLabel={continueLabel} onClick={() => void proceed()} />
        </div>
      )}
    </section>
  );
}

export default GarcyNotificationStack;
