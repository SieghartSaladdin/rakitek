"use client";

import { useRef } from "react";
import { reducedMotion } from "./dom";
import { createHeadline } from "./headline";
import { MomentTitle } from "./MomentTitle";
import { useEngine } from "./scope";
import "./defaults.css";
import "./headline.css";

export interface GarcyPixelHeadlineProps {
  /** First line, then the italic word that flips in before the rest of the second line. */
  first?: string;
  insert?: string;
  last?: string;
  /** Wait before the reveal (the source starts it 1300 ms after the tornado takes off). */
  delayMs?: number;
  /** Pixel reveal, hold, flip-in and hover replay from the source engine. */
  engine?: boolean;
  onComplete?: () => void;
}

/** Compact uppercase headline (copied from MomentScene) that rasterises its own words, reveals them through 8, 4 and 2 px noise cells and flips an italic word in. Place it in a positioned parent. */
export function GarcyPixelHeadline({ first = "We design", insert = "for", last = "that moment.", delayMs = 1300, engine = true, onComplete }: GarcyPixelHeadlineProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const done = useRef(onComplete);
  done.current = onComplete;
  useEngine(ref, (root) => {
    if (!engine) {
      root.classList.add("text-ready", "for-ready");
      return;
    }
    const headline = createHeadline(root, reducedMotion(), () => done.current?.());
    const timer = window.setTimeout(headline.reveal, reducedMotion().matches ? 0 : delayMs);
    return () => { window.clearTimeout(timer); headline.stop(); };
  });
  return <MomentTitle ref={ref} labels={{ title: `${first} ${insert} ${last}`, first, insert, last }} />;
}

export default GarcyPixelHeadline;
