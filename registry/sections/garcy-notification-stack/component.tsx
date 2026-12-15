"use client";

import { useRef } from "react";
import { setupArrowReveals, setupButtonPixels } from "./button-effects";
import { MESSAGES, PORTRAIT_SRCS } from "./content";
import { DEMO_MESSAGES, DEMO_PORTRAITS, DEMO_REEL_POSTER } from "./demo-messages";
import { reducedMotion } from "./dom";
import { OpeningScene } from "./OpeningScene";
import { scope, useEngine } from "./scope";
import "./defaults.css";
import "./opening.css";

/** The copied source markup, for a host that runs its own orchestrator (the demo page). */
export { OpeningScene };

export interface GarcyNotificationStackProps {
  id?: string;
  /** Arrive one by one (the source delivers four). */
  messages?: { sender: string; text: string }[];
  /** Sixteen portraits in four balanced rows; one row is shuffled per replay. */
  portraits?: string[];
  /** Muted looping reel behind the stack, and its poster. */
  videoSrc?: string;
  posterSrc?: string;
  title?: string;
  continueLabel?: string;
  listLabel?: string;
  stackLabel?: string;
  /** Render inside its own fixed `.stage` frame like the source. Set false inside the stage-shell template. */
  stage?: boolean;
  /** Mount the copied engine (`opening.ts` and the opening part of `app.ts`). */
  engine?: boolean;
  /** After the cards and the screen have dropped away. Without it the messages arrive again. */
  onContinue?: () => void;
}

export function GarcyNotificationStack({
  id,
  messages = DEMO_MESSAGES,
  portraits = DEMO_PORTRAITS,
  videoSrc,
  posterSrc = DEMO_REEL_POSTER,
  title = "Brands people text each other about.",
  continueLabel = "Continue to our work",
  listLabel = "Messages",
  stackLabel = "Notifications arriving",
  stage = true,
  engine = true,
  onContinue,
}: GarcyNotificationStackProps) {
  const ref = useRef<HTMLDivElement>(null);
  const done = useRef(onContinue);
  done.current = onContinue;
  useEngine(ref, (root) => {
    if (!engine) return;
    MESSAGES.splice(0, MESSAGES.length, ...messages);
    PORTRAIT_SRCS.splice(0, PORTRAIT_SRCS.length, ...portraits);
    let stop: (() => void) | undefined, cancelled = false;
    import("./opening-host").then(({ bootOpening }) => {
      if (cancelled) return;
      scope.root = root;
      setupButtonPixels(reducedMotion());
      setupArrowReveals(reducedMotion());
      stop = bootOpening(done);
    });
    return () => { cancelled = true; stop?.(); };
  });
  const scene = <OpeningScene id={id} labels={{ title, continueLabel, stack: stackLabel, list: listLabel }} media={{ poster: posterSrc, video: videoSrc }} />;
  return (
    <div ref={ref} data-garcy="" style={{ display: "contents" }}>
      {stage ? <div className="stage" data-phase="arriving">{scene}</div> : scene}
    </div>
  );
}

export default GarcyNotificationStack;
