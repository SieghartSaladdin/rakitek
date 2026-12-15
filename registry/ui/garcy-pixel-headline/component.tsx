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
  /** Height of the positioned box the headline is centred in. */
  height?: number | string;
  /** Pixel reveal, hold, flip-in and hover replay from the source engine. */
  engine?: boolean;
  onComplete?: () => void;
}

/** Compact uppercase headline (copied from MomentScene) that rasterises its own words, reveals them through 8, 4 and 2 px noise cells and flips an italic word in. */
export function GarcyPixelHeadline({ first = "We design", insert = "for", last = "that moment.", delayMs = 1300, height = 240, engine = true, onComplete }: GarcyPixelHeadlineProps) {
  const ref = useRef<HTMLDivElement>(null);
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
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <div ref={ref} style={{ position: "relative", height }}>
        <MomentTitle labels={{ title: `${first} ${insert} ${last}`, first, insert, last }} />
      </div>
    </div>
  );
}

export default GarcyPixelHeadline;
