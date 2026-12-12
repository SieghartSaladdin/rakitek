"use client";

import { Fragment, useRef, type RefObject } from "react";
import { ICONS } from "./assets";
import { prepareEntry, setupSpotlight } from "./atmosphere";
import { setupButtonPixels } from "./button-effects";
import { ENTRY_LOGO, ENTRY_PRELOAD } from "./content";
import { reducedMotion } from "./dom";
import { useEngine } from "./scope";
import "./defaults.css";
import "./entry.css";

export interface GarcyIntroLoaderProps {
  id?: string;
  /** Still behind the dither reveal and the ambient mosaic. */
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
  /** Render inside its own fixed `.stage` frame like the source. Set false inside the stage-shell template or the demo page. */
  stage?: boolean;
  /** Mount the copied engine (`atmosphere.ts`). The demo page sets false and drives it from its own orchestrator. */
  engine?: boolean;
  /** Either button; the loader fades out once this settles. */
  onEnter?: (sound: boolean) => void | Promise<void>;
}

function GarcyIntroLoaderMarkup({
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
  const ref = useRef<HTMLElement>(null);
  const enter = useRef(onEnter);
  enter.current = onEnter;

  useEngine(ref, (root) => {
    if (!engine) return;
    ENTRY_PRELOAD.splice(0, ENTRY_PRELOAD.length, ...[...preload, logo.src, logo.src, logo.src, logo.src, logo.src].slice(0, 5));
    Object.assign(ENTRY_LOGO, { src: logo.src, alt: logo.label, lottie: logo.lottieSrc ?? "data:," });
    const frame = root.matches(".stage") ? root : (root.closest<HTMLElement>(".stage") ?? root);
    const reduced = reducedMotion();
    setupButtonPixels(reduced);
    setupSpotlight(frame);
    prepareEntry({ stage: frame, soundBytes: Promise.resolve(), onEnter: async (sound) => { await enter.current?.(sound); } });
  });

  const scene = (
    <section ref={stage ? undefined : ref} id={id} className="entry" aria-label={ariaLabel}>
      <img className="entry-image" src={imageSrc} alt="" fetchPriority="high" width={1920} height={1362} crossOrigin="anonymous" />
      <p className="entry-intro">
        {introLines.map((line, i) => (
          <Fragment key={i}>
            {i > 0 && <br />}
            {line}
          </Fragment>
        ))}
      </p>
      <p className="entry-since">
        <img src={ICONS.asterisk} alt="" />
        {sinceLabel}
      </p>
      <canvas className="entry-dither" aria-hidden="true" />
      <canvas className="entry-spotlight" aria-hidden="true" />
      <div className="entry-center">
        <div className="entry-logo" role="img" aria-label={logo.label}>
          <img src={logo.src} alt="" />
        </div>
        <p className="entry-status" role="status">{statusLabel}</p>
        <div className="entry-actions" hidden>
          <button className="enter-sound" type="button" aria-label={enterAriaLabel}>
            <span>{enterLabel}</span>
            <span className="entry-choice-note">
              <span>{enterNotes[0]}</span>
              <span>{enterNotes[1]}</span>
            </span>
            <img className="entry-sound-art" src={ICONS.equalizer} alt="" />
          </button>
          <button className="enter-silent" type="button">{secondaryLabel}</button>
        </div>
      </div>
    </section>
  );
  if (!stage) return scene;
  return (
    <div ref={ref as RefObject<HTMLDivElement>} className="stage" data-phase="loading">
      {scene}
    </div>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyIntroLoader(props: GarcyIntroLoaderProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyIntroLoaderMarkup {...props} />
    </div>
  );
}

export default GarcyIntroLoader;
