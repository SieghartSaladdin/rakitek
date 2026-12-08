"use client";

import { createElement, useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { pixelReveal } from "./raster";
import styles from "./styles.module.css";

export type GarcyHeadlineLine = string | { before?: string; insert: string; after?: string };

export interface GarcyPixelHeadlineProps {
  /** Each entry is one line; an object line drops an italic serif word in between its parts. */
  lines: GarcyHeadlineLine[];
  as?: "h1" | "h2" | "h3" | "p";
  id?: string;
  /** Box width; lines centre inside it. */
  width?: number | string;
  /** Max width of the italic insert once it slides in. */
  insertWidth?: number;
  /** When to run the pixel reveal: on mount, when scrolled into view, or never (static text). */
  reveal?: "mount" | "visible" | "none";
  delayMs?: number;
  durationMs?: number;
  /** Pause between the words appearing and the italic insert sliding in. */
  holdMs?: number;
  /** Hovering hides the insert; leaving replays the reveal. */
  replayOnHover?: boolean;
  ariaLabel?: string;
  className?: string;
}

type Phase = "idle" | "pixels" | "text" | "insert";
const PHASE_CLASS: Record<Phase, string> = { idle: "phaseIdle", pixels: "phasePixels", text: "phaseText", insert: "phaseInsert" };
const flat = (line: GarcyHeadlineLine) => (typeof line === "string" ? line : [line.before, line.insert, line.after].filter(Boolean).join(" "));

export function GarcyPixelHeadline({
  lines,
  as = "h2",
  id,
  width = 230,
  insertWidth = 34,
  reveal = "visible",
  delayMs = 0,
  durationMs = 1900,
  holdMs = 1500,
  replayOnHover = true,
  ariaLabel,
  className,
}: GarcyPixelHeadlineProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const runRef = useRef(0);
  const [phase, setPhase] = useState<Phase>(reveal === "none" ? "insert" : "idle");
  const hasInsert = lines.some((line) => typeof line !== "string");

  const run = useCallback(async () => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const id = ++runRef.current;
    if (!root || !canvas || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("insert");
      return;
    }
    setPhase("pixels");
    await document.fonts.ready;
    await pixelReveal(root, canvas, durationMs, () => id !== runRef.current);
    if (id !== runRef.current) return;
    setPhase("text");
    if (!hasInsert) return;
    window.setTimeout(() => {
      if (id === runRef.current) setPhase("insert");
    }, holdMs);
  }, [durationMs, holdMs, hasInsert]);

  useEffect(() => {
    if (reveal === "none") return;
    let timer = 0;
    const go = () => {
      timer = window.setTimeout(() => void run(), delayMs);
    };
    if (reveal === "mount") go();
    const root = rootRef.current;
    let observer: IntersectionObserver | undefined;
    if (reveal === "visible" && root) {
      observer = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer?.disconnect();
          go();
        }
      });
      observer.observe(root);
    }
    return () => {
      runRef.current++;
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, [reveal, delayMs, run]);

  const onEnter = (e: React.PointerEvent) => {
    if (!replayOnHover || e.pointerType !== "mouse" || phase !== "insert" || !hasInsert) return;
    runRef.current++;
    setPhase("text");
  };
  const onLeave = (e: React.PointerEvent) => {
    if (!replayOnHover || e.pointerType !== "mouse" || phase !== "text" || !hasInsert) return;
    void run();
  };

  const style = { "--headline-width": typeof width === "number" ? `${width}px` : width, "--insert-width": `${insertWidth}px` } as CSSProperties;
  return createElement(
    as,
    {
      ref: (node: HTMLElement | null) => {
        rootRef.current = node;
      },
      id,
      className: [styles.title, styles[PHASE_CLASS[phase]], className ?? ""].filter(Boolean).join(" "),
      style,
      "aria-label": ariaLabel ?? lines.map(flat).join(" "),
      onPointerEnter: onEnter,
      onPointerLeave: onLeave,
    },
    <span className={styles.words} aria-hidden="true">
      {lines.map((line, i) =>
        typeof line === "string" ? (
          <span key={i} className={styles.line} data-part="">
            {line}
          </span>
        ) : (
          <span key={i} className={`${styles.line} ${styles.insertLine} ${line.before ? styles.afterBefore : ""}`}>
            {line.before && <span data-part="">{line.before}</span>}
            <em className={styles.insert} data-insert="">
              {line.insert}
            </em>
            {line.after && (
              <span className={styles.after} data-part="">
                {line.after}
              </span>
            )}
          </span>
        ),
      )}
    </span>,
    <canvas ref={canvasRef} className={styles.pixels} aria-hidden="true" />,
  );
}

export default GarcyPixelHeadline;
