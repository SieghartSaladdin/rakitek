"use client";

import { useEffect, useRef, useState } from "react";
import { GarcyContinueArrow } from "@registry/ui/garcy-continue-arrow/component";
import { GarcyPixelHeadline, type GarcyHeadlineLine } from "@registry/ui/garcy-pixel-headline/component";
import { GarcyClientLogoWall, type GarcyLogo } from "@registry/sections/garcy-client-logo-wall/component";
import { GarcyTestimonialRail, type GarcyRailItem } from "@registry/sections/garcy-testimonial-rail/component";
import { StoryCopy } from "./copy";
import { runRunway } from "./runway";
import styles from "./styles.module.css";

export interface GarcyApproachStoryProps {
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
}

export function GarcyApproachStory({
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
}: GarcyApproachStoryProps) {
  const scrollerRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const wallRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(initialProgress);
  const [titleShown, setTitleShown] = useState(initialProgress > 1.75);

  useEffect(() => {
    const scroller = scrollerRef.current, viewport = viewportRef.current, copy = copyRef.current, titleEl = titleRef.current;
    if (!scroller || !viewport || !copy || !titleEl) return;
    scroller.scrollTop = initialProgress * viewport.clientHeight;
    return runRunway({
      scroller,
      viewport,
      copy,
      title: titleEl,
      wall: wallRef.current,
      rail: railRef.current,
      onProgress: (p) => {
        setProgress(p);
        if (p > 1.75) setTitleShown(true);
      },
    });
  }, [initialProgress]);

  return (
    <section ref={scrollerRef} id={id} className={`${styles.story} ${styles[layout]}`} aria-label={ariaLabel} tabIndex={0}>
      <div className={styles.runway}>
        <div ref={viewportRef} className={styles.viewport}>
          <div ref={copyRef} className={styles.copy}>
            <StoryCopy paragraphs={paragraphs} />
          </div>
          <div ref={titleRef} className={styles.title}>
            {titleShown && <GarcyPixelHeadline lines={title} insertWidth={titleInsertWidth} reveal="mount" holdMs={1500} />}
          </div>
          {showLogos && logos.length > 0 && (
            <div ref={wallRef} className={styles.wall}>
              <GarcyClientLogoWall layout="embedded" logos={logos} label={logosLabel} />
            </div>
          )}
          {showContinue && (
            <div className={styles.continue}>
              <GarcyContinueArrow ready={progress >= 2.8} ariaLabel={continueLabel} onClick={onContinue} />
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
