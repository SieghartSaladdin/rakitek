"use client";

import { useCallback, useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { GarcyContinueArrow } from "@registry/ui/garcy-continue-arrow/component";
import { GarcyPixelHeadline, pixelRevealWords, type GarcyHeadlineLine } from "@registry/ui/garcy-pixel-headline/component";
import { GarcyClientLogoWall, type GarcyLogo } from "@registry/sections/garcy-client-logo-wall/component";
import { GarcyTestimonialRail, type GarcyRailItem } from "@registry/sections/garcy-testimonial-rail/component";
import { StoryCopy } from "./copy";
import { departStory } from "./depart";
import { runRunway } from "./runway";
import styles from "./styles.module.css";

/** Lets a host continue or go back from its own gestures. */
export interface GarcyApproachStoryHandle {
  /** Fly the copy, title, logos and cards away, then call onContinue. Without `force` it waits for the end of the runway. */
  proceed: (force?: boolean) => void;
  atEnd: () => boolean;
  atTop: () => boolean;
}

export interface GarcyApproachStoryProps {
  ref?: Ref<GarcyApproachStoryHandle>;
  id?: string;
  layout?: "standalone" | "scene";
  ariaLabel?: string;
  /** Paragraphs; *word* renders as the italic accent and "\n" as a line break. */
  paragraphs: string[];
  title: GarcyHeadlineLine[];
  titleInsertWidth?: number;
  logos?: GarcyLogo[];
  showLogos?: boolean;
  logosLabel?: string;
  testimonials?: GarcyRailItem[];
  showTestimonials?: boolean;
  testimonialsLabel?: string;
  continueLabel?: string;
  showContinue?: boolean;
  onContinue?: () => void;
  /** Start position in viewport heights (0 copy, 2.28 logos, 3.335 testimonials). */
  initialProgress?: number;
  /** Coming back from a later scene: start at the end with the title already settled. */
  resume?: boolean;
  /** Pixel reveal of the copy on start (per line, ms) and the stagger between lines. */
  copyRevealMs?: number;
  copyStaggerMs?: number;
  /** Continue dissolves the scene upward before onContinue. */
  exitAnimation?: boolean;
  /** Fade the scene in (1400ms) on start; false shows it at once. */
  fadeIn?: boolean;
  /** false fades the scene out (1400ms). */
  visible?: boolean;
}

export function GarcyApproachStory({
  ref,
  id,
  layout = "standalone",
  ariaLabel = "Our approach and client stories",
  paragraphs,
  title,
  titleInsertWidth = 60,
  logos = [],
  showLogos = true,
  logosLabel = "Selected clients",
  testimonials = [],
  showTestimonials = true,
  testimonialsLabel = "Client testimonials. Drag or use left and right arrows.",
  continueLabel = "Continue",
  showContinue = true,
  onContinue,
  initialProgress = 0,
  resume = false,
  copyRevealMs = 800,
  copyStaggerMs = 95,
  exitAnimation = true,
  fadeIn = true,
  visible = true,
}: GarcyApproachStoryProps) {
  const scrollerRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const wallRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(initialProgress);
  const [titleShown, setTitleShown] = useState(initialProgress > 1.75 || resume);
  const [shown, setShown] = useState(!fadeIn);
  const [leaving, setLeaving] = useState(false);
  const progressRef = useRef(initialProgress);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current, viewport = viewportRef.current, copy = copyRef.current, titleEl = titleRef.current;
    if (!scroller || !viewport || !copy || !titleEl) return;
    scroller.scrollTop = resume ? scroller.scrollHeight - scroller.clientHeight : initialProgress * viewport.clientHeight;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stop = runRunway({
      scroller,
      viewport,
      copy,
      title: titleEl,
      wall: wallRef.current,
      rail: railRef.current,
      onProgress: (p) => {
        progressRef.current = p;
        setProgress(p);
        if (p > 1.75) setTitleShown(true);
      },
    });
    const unreveal = !resume && initialProgress < 1.75 ? pixelRevealWords(copy, { duration: copyRevealMs, stagger: copyStaggerMs, selector: "[data-word]", reduced }) : () => undefined;
    return () => {
      stop();
      unreveal();
    };
  }, [initialProgress, resume, copyRevealMs, copyStaggerMs]);

  const atEnd = useCallback(() => {
    const vh = viewportRef.current?.clientHeight ?? 1;
    return progressRef.current >= 3.335 - 3 / vh;
  }, []);
  const proceed = useCallback(
    async (force = false) => {
      if (leaving || (!force && !atEnd())) return;
      setLeaving(true);
      const viewport = viewportRef.current;
      const texts = [copyRef.current, titleRef.current, wallRef.current].filter((el): el is HTMLDivElement => Boolean(el));
      const cards = [...(railRef.current?.firstElementChild?.firstElementChild?.children ?? [])] as HTMLElement[];
      if (exitAnimation && viewport) await departStory(viewport, texts, cards, matchMedia("(prefers-reduced-motion: reduce)").matches).done;
      onContinue?.();
    },
    [leaving, atEnd, exitAnimation, onContinue],
  );
  useImperativeHandle(ref, () => ({ proceed: (force) => void proceed(force), atEnd, atTop: () => (scrollerRef.current?.scrollTop ?? 0) <= 1 }), [proceed, atEnd]);

  return (
    <section ref={scrollerRef} id={id} className={[styles.story, styles[layout], shown && visible ? styles.shown : ""].filter(Boolean).join(" ")} aria-label={ariaLabel} tabIndex={0}>
      <div className={styles.runway}>
        <div ref={viewportRef} className={styles.viewport}>
          <div ref={copyRef} className={styles.copy}>
            <StoryCopy paragraphs={paragraphs} />
          </div>
          <div ref={titleRef} className={styles.title}>
            {titleShown && (
              <GarcyPixelHeadline lines={title} insertWidth={titleInsertWidth} reveal={resume ? "none" : "mount"} durationMs={1900} holdMs={1500} insertMotion="unfold" unfoldDelayMs={250} />
            )}
          </div>
          {showLogos && logos.length > 0 && (
            <div ref={wallRef} className={styles.wall}>
              <GarcyClientLogoWall layout="embedded" logos={logos} label={logosLabel} />
            </div>
          )}
          {showContinue && (
            <div className={styles.continue}>
              <GarcyContinueArrow ready={progress >= 2.8} ariaLabel={continueLabel} onClick={() => void proceed(true)} />
            </div>
          )}
          {showTestimonials && testimonials.length > 0 && (
            <div ref={railRef} className={styles.rail}>
              <GarcyTestimonialRail layout="embedded" items={testimonials} label={testimonialsLabel} entrance={false} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default GarcyApproachStory;
