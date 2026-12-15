"use client";

import { useRef } from "react";
import { ICONS } from "./assets";
import { prepareEntry, setupSpotlight } from "./atmosphere";
import { setupButtonPixels } from "./button-effects";
import { ENTRY_LOGO, ENTRY_PRELOAD } from "./content";
import { $, reducedMotion } from "./dom";
import { EntryScene } from "./EntryScene";
import { useEngine } from "./scope";
import "./defaults.css";
import "./entry.css";

/** The copied source markup, for a host that runs its own orchestrator (the demo page). */
export { EntryScene };

export interface GarcyIntroLoaderProps {
  id?: string;
  /** Still behind the dither reveal and the ambient mosaic (needs CORS: the dither reads its pixels). */
  imageSrc?: string;
  introLines?: string[];
  sinceLabel?: string;
  /** Wordmark across the bottom; `lottieSrc` plays an authored Lottie once before the buttons, like the source. */
  logo?: { src: string; label: string; lottieSrc?: string };
  statusLabel?: string;
  enterLabel?: string;
  enterNotes?: [string, string];
  enterAriaLabel?: string;
  secondaryLabel?: string;
  /** Up to five images decoded during the loading reveal (the source warms its next scene here). */
  preload?: string[];
  ariaLabel?: string;
  /** Render inside its own fixed `.stage` frame like the source. Set false inside the stage-shell template. */
  stage?: boolean;
  /** Mount the copied engine (`atmosphere.ts`). */
  engine?: boolean;
  /** Either button; the loader fades out once this settles. */
  onEnter?: (sound: boolean) => void | Promise<void>;
}

export function GarcyIntroLoader({
  id,
  imageSrc = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=75&auto=format&fit=crop",
  introLines = ["A brand that feels like you.", "Something people stop for, mid-scroll and mid-street.", "That is what you are after."],
  sinceLabel = "Joy through design since 2008",
  logo = { src: ICONS.wordmark, label: "varsa studio" },
  statusLabel = "Getting things ready",
  enterLabel = "Enter studio",
  enterNotes = ["cookies on", "sound on"],
  enterAriaLabel = "Enter studio with cookies and sound",
  secondaryLabel = "Enter without cookies",
  preload = [],
  ariaLabel = "Welcome to the studio",
  stage = true,
  engine = true,
  onEnter,
}: GarcyIntroLoaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enter = useRef(onEnter);
  enter.current = onEnter;
  useEngine(ref, () => {
    if (!engine) return;
    ENTRY_PRELOAD.splice(0, ENTRY_PRELOAD.length, ...[...preload, logo.src, logo.src, logo.src, logo.src, logo.src].slice(0, 5));
    Object.assign(ENTRY_LOGO, { src: logo.src, alt: logo.label, lottie: logo.lottieSrc ?? "data:," });
    const frame = $<HTMLElement>(".entry").closest<HTMLElement>(".stage") ?? $<HTMLElement>(".entry");
    setupButtonPixels(reducedMotion());
    setupSpotlight(frame);
    prepareEntry({ stage: frame, soundBytes: Promise.resolve(), onEnter: async (sound) => { await enter.current?.(sound); } });
  });
  const labels = { title: ariaLabel, logo: logo.label, status: statusLabel, enter: enterLabel, enterAria: enterAriaLabel, noteA: enterNotes[0], noteB: enterNotes[1], secondary: secondaryLabel };
  const scene = <EntryScene id={id} ENTRY_INTRO={introLines} SITE={{ since: sinceLabel }} labels={labels} media={{ image: imageSrc, since: ICONS.asterisk, logo: logo.src, art: ICONS.equalizer }} />;
  return (
    <div ref={ref} data-garcy="" style={{ display: "contents" }}>
      {stage ? <div className="stage" data-phase="loading">{scene}</div> : scene}
    </div>
  );
}

export default GarcyIntroLoader;
