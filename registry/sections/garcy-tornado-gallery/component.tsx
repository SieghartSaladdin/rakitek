"use client";

import { useRef } from "react";
import { setupArrowReveals, setupButtonPixels } from "./button-effects";
import { fill, GALLERY_IMAGES, type GalleryImage } from "./content";
import { DEMO_GALLERY } from "./demo-gallery";
import { $, reducedMotion } from "./dom";
import { createMomentScene } from "./moment";
import { MomentScene } from "./MomentScene";
import { useEngine } from "./scope";
import "./defaults.css";
import "./moment.css";

export type { GalleryImage };
/** The copied source markup, for a host that runs its own orchestrator (the demo page). */
export { MomentScene };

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
  /** Render inside its own fixed `.stage` frame like the source. Set false inside the stage-shell template. */
  stage?: boolean;
  /** Mount the copied engine (`moment.ts`). */
  engine?: boolean;
  /** After the cards fly off. Without it the scene plays again. */
  onContinue?: () => void;
}

export function GarcyTornadoGallery({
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
  const ref = useRef<HTMLDivElement>(null);
  const done = useRef(onContinue);
  done.current = onContinue;
  useEngine(ref, () => {
    if (!engine) return;
    fill(GALLERY_IMAGES, images);
    const reduced = reducedMotion(), scene = $(".next-scene"), moment = createMomentScene(scene, reduced);
    setupButtonPixels(reduced);
    setupArrowReveals(reduced);
    scene.inert = false;
    scene.setAttribute("aria-hidden", "false");
    moment.start();
    // The source orchestrator's continuePortfolio(): leave, then hand over.
    $(".moment-continue", scene).addEventListener("click", async () => {
      if (!moment.canContinue()) return;
      scene.classList.add("moment-leaving");
      await moment.leave();
      if (done.current) done.current();
      else { moment.reset(); moment.start(); }
    });
    return () => moment.reset();
  });
  const scene = <MomentScene id={id} labels={{ title: ariaLabel, help: helpText, hint, continueLabel, ...headline }} />;
  return (
    <div ref={ref} data-garcy="" style={{ display: "contents" }}>
      {stage ? <div className="stage" data-phase="next">{scene}</div> : scene}
    </div>
  );
}

export default GarcyTornadoGallery;
