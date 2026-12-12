"use client";

import { useRef } from "react";
import { reducedMotion } from "./dom";
import { createHeadline } from "./headline";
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

/** Compact uppercase headline that rasterises its own words, reveals them through 8, 4 and 2 px noise cells and flips an italic word in. */
function GarcyPixelHeadlineMarkup({ first = "We design", insert = "for", last = "that moment.", delayMs = 1300, height = 240, engine = true, onComplete }: GarcyPixelHeadlineProps) {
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
    <div ref={ref} style={{ position: "relative", height }}>
      <h2 className="moment-title" aria-label={`${first} ${insert} ${last}`}>
        <span className="moment-words" aria-hidden="true">
          <span>{first}</span>
          <span className="moment-line">
            <em>{insert}</em>
            <span>{last}</span>
          </span>
        </span>
        <canvas className="headline-pixels" aria-hidden="true" />
      </h2>
    </div>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyPixelHeadline(props: GarcyPixelHeadlineProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyPixelHeadlineMarkup {...props} />
    </div>
  );
}

export default GarcyPixelHeadline;
