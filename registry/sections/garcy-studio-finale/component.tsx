"use client";

import { useRef } from "react";
import { ICONS } from "./assets";
import { GALLERY_IMAGES, STUDIO_PHOTO_ALT, type GalleryImage } from "./content";
import { DEMO_GALLERY } from "./demo-gallery";
import { DEMO_TEAM } from "./demo-team";
import { $, reducedMotion } from "./dom";
import { FinalScene, type TeamMember } from "./FinalScene";
import { bakeGrain } from "./grain";
import { useEngine } from "./scope";
import "./defaults.css";
import "./final.css";

/** The copied source markup, for a host that runs its own orchestrator (the demo page). */
export { FinalScene };

/** `profileHref` makes the whole card a link (the source links one profile). */
export type GarcyTeamMember = TeamMember;

export interface GarcyStudioFinaleProps {
  id?: string;
  /** Closing copy; the last paragraph is set in white. */
  copy?: string[];
  /** Three title lines; `*word*` in the last one is set in the italic accent. */
  titleLines?: [string, string, string];
  /** Spinning mark under the title. */
  mark?: { src: string; alt: string };
  name?: string;
  address?: string[];
  copyright?: string;
  email?: string;
  team?: GarcyTeamMember[];
  /** Studio photos in this list (`group: "studio-photos"`) are appended to the team strip, as in the source. */
  gallery?: GalleryImage[];
  studioPhotoAlt?: string;
  ariaLabel?: string;
  teamLabel?: string;
  /** Render inside its own fixed `.stage` frame like the source. Set false inside the stage-shell template. */
  stage?: boolean;
  /** Mount the copied engine (`final.ts`). */
  engine?: boolean;
}

export function GarcyStudioFinale({
  id,
  copy = [
    "You have seen what bold looks like. You know the difference between a brand that fits and one that defines. We build for people who refuse to be forgettable, who want something they are proud of before it even launches and that stays above the average.",
    "If that’s you, let’s make it.",
  ],
  titleLines = ["The safest thing", "you can do now", "is be *unmistakable.*"],
  mark = { src: ICONS.mark, alt: "Joy through design" },
  name = "varsa.studio",
  address = ["Harbour Street 12", "10115 Berlin", "VAT: DE000000000"],
  copyright = "© 2026 varsa.studio",
  email = "hello@varsa.studio",
  team = DEMO_TEAM,
  gallery = DEMO_GALLERY,
  studioPhotoAlt = "Life at the studio",
  ariaLabel = "Let’s make it",
  teamLabel = "Meet the studio. Swipe or use arrow keys.",
  stage = true,
  engine = true,
}: GarcyStudioFinaleProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEngine(ref, (root) => {
    if (!engine) return;
    GALLERY_IMAGES.splice(0, GALLERY_IMAGES.length, ...gallery);
    STUDIO_PHOTO_ALT.text = studioPhotoAlt;
    if (!root.querySelector(".story-viewport")) bakeGrain($(".final-scene"));
    let cancelled = false, reset = () => {};
    import("./final").then(({ createFinal }) => {
      if (cancelled) return;
      const finale = createFinal(reducedMotion());
      reset = finale.reset;
      finale.start();
    });
    return () => { cancelled = true; reset(); };
  });
  const [plain, accent = ""] = titleLines[2].split(/\*([^*]+)\*/);
  const labels = { title: ariaLabel, lineA: titleLines[0], lineB: titleLines[1], lineC: plain.trim(), accent, mark: mark.alt, team: teamLabel };
  const scene = <FinalScene id={id} FINAL_COPY={copy} SITE={{ name, address, copyright, email }} TEAM={team} labels={labels} media={{ mark: mark.src }} />;
  return (
    <div ref={ref} data-garcy="" style={{ display: "contents" }}>
      {stage ? <div className="stage" data-phase="final">{scene}</div> : scene}
    </div>
  );
}

export default GarcyStudioFinale;
