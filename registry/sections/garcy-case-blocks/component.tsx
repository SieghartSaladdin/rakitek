"use client";

import { useRef } from "react";
import { ICONS } from "./assets";
import { CaseBlocks } from "./CaseBlocks";
import { CaseMedia } from "./CaseMedia";
import { CaseLabels, CasePage } from "./CasePage";
import { CaseStudies } from "./CaseStudies";
import { PROJECTS } from "./content";
import { DEMO_CASES } from "./demo-cases";
import { reducedMotion } from "./dom";
import { FactList } from "./FactList";
import { useEngine } from "./scope";
import type { CaseStudy } from "./types";
import "./defaults.css";
import "./case.css";

/** The copied source markup (blocks and footer part of CasePage), for a host that runs its own orchestrator. */
export { CaseBlocks, CaseLabels, CaseMedia, CasePage, CaseStudies, FactList };
export type { CaseStudy };

export interface GarcyCaseBlocksProps {
  id?: string;
  /** Case study in the source's data shape: rows of media, panels and paragraphs, closing copy, facts and credits. */
  project?: CaseStudy;
  regionLabel?: string;
  backLabel?: string;
  returnLabel?: string;
  backHref?: string;
  creditsLabel?: string;
  /** Render inside its own fixed `.stage` frame like the source. Set false inside the stage-shell template. */
  stage?: boolean;
  /** Mount the copied engine (`project-pages.ts`): blocks pixel-resolve and rise in as they scroll into view. */
  engine?: boolean;
  /** Back pill, "Back to projects" and Escape. Without it the page scrolls back up and reveals again. */
  onBack?: () => void;
}

export function GarcyCaseBlocks({
  id,
  project = DEMO_CASES[0],
  regionLabel = "Project details",
  backLabel = "Back",
  returnLabel = "Back to projects",
  backHref = "#work",
  creditsLabel = "Credits",
  stage = true,
  engine = true,
  onBack,
}: GarcyCaseBlocksProps) {
  const ref = useRef<HTMLDivElement>(null);
  const back = useRef(onBack);
  back.current = onBack;
  useEngine(ref, () => {
    if (!engine) return;
    PROJECTS.splice(0, PROJECTS.length, project);
    const pages = import("./project-pages").then(({ createProjectPages }) => {
      const p = createProjectPages(reducedMotion(), () => (back.current ? back.current() : p.start(project.slug)));
      p.start(project.slug);
      return p;
    });
    return () => { pages.then((p) => p.reset()); };
  });
  const scene = (
    <CaseLabels.Provider value={{ returnHref: backHref, returnIcon: ICONS.back, returnLabel, credits: creditsLabel }}>
      <CaseStudies id={id} PROJECTS={[project]} labels={{ region: regionLabel, back: backLabel, backHref }} />
    </CaseLabels.Provider>
  );
  return (
    <div ref={ref} data-garcy="" style={{ display: "contents" }}>
      {stage ? <div className="stage" data-phase="case">{scene}</div> : scene}
    </div>
  );
}

export default GarcyCaseBlocks;
