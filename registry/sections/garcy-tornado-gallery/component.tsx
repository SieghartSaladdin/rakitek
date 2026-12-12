"use client";

import { useId, useRef, type RefObject } from "react";
import { setupArrowReveals, setupButtonPixels } from "./button-effects";
import { fill, GALLERY_IMAGES, type GalleryImage } from "./content";
import { DEMO_GALLERY } from "./demo-gallery";
import { $, reducedMotion } from "./dom";
import { createMomentScene } from "./moment";
import { useEngine } from "./scope";
import "./defaults.css";
import "./moment.css";

export type { GalleryImage };

export interface GarcyTornadoGalleryProps {
  id?: string;
  /** Cards of the tornado (the source flies 20). */
  images?: GalleryImage[];
  /** Headline: first line, then the italic word that flips in before the rest of the second line. */
  headline?: { first: string; insert: string; last: string };
  ariaLabel?: string;
  helpText?: string;
  hint?: string;
  continueLabel?: string;
  /** Render inside its own fixed `.stage` frame like the source. Set false inside the stage-shell template or the demo page. */
  stage?: boolean;
  /** Mount the copied engine (`moment.ts`). The demo page sets false and drives the scene from its own orchestrator. */
  engine?: boolean;
  /** After the cards fly off. Without it the scene plays again. */
  onContinue?: () => void;
}

function GarcyTornadoGalleryMarkup({
  id,
  images = DEMO_GALLERY,
  headline = { first: "We design", insert: "for", last: "that moment." },
  ariaLabel = "We design for that moment",
  helpText = "Drag to rotate and move the gallery. Use arrow keys to explore and Home to reset the view.",
  hint = "Drag to explore · Scroll to continue",
  continueLabel = "Continue to portfolio",
  stage = true,
  engine = true,
  onContinue,
}: GarcyTornadoGalleryProps) {
  const ref = useRef<HTMLElement>(null);
  const helpId = useId();
  const done = useRef(onContinue);
  done.current = onContinue;

  useEngine(ref, (root) => {
    if (!engine) return;
    fill(GALLERY_IMAGES, images);
    const reduced = reducedMotion();
    const scene = root.matches(".next-scene") ? root : $(".next-scene", root);
    const moment = createMomentScene(scene, reduced);
    setupButtonPixels(reduced);
    setupArrowReveals(reduced);
    scene.inert = false;
    scene.setAttribute("aria-hidden", "false");
    moment.start();
    $(".moment-continue", scene).addEventListener("click", async () => {
      if (!moment.canContinue()) return;
      scene.classList.add("moment-leaving");
      await moment.leave();
      if (done.current) done.current();
      else { moment.reset(); moment.start(); }
    });
    return () => moment.reset();
  });

  const scene = (
    <section
      ref={stage ? undefined : ref}
      id={id}
      className="next-scene"
      aria-label={ariaLabel}
      aria-describedby={helpId}
      aria-hidden="true"
      tabIndex={0}
      inert
    >
      <p id={helpId} className="sr-only">
        {helpText}
      </p>
      <p className="tornado-hint" aria-hidden="true">{hint}</p>
      <button className="moment-continue" type="button" aria-label={continueLabel} disabled>↓</button>
      <div className="tornado" aria-hidden="true">
        <div className="tornado-cards" />
      </div>
      <h2 className="moment-title" aria-label={`${headline.first} ${headline.insert} ${headline.last}`}>
        <span className="moment-words" aria-hidden="true">
          <span>{headline.first}</span>
          <span className="moment-line">
            <em>{headline.insert}</em>
            <span>{headline.last}</span>
          </span>
        </span>
        <canvas className="headline-pixels" aria-hidden="true" />
      </h2>
    </section>
  );
  if (!stage) return scene;
  return (
    <div ref={ref as RefObject<HTMLDivElement>} className="stage" data-phase="next">
      {scene}
    </div>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyTornadoGallery(props: GarcyTornadoGalleryProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyTornadoGalleryMarkup {...props} />
    </div>
  );
}

export default GarcyTornadoGallery;
