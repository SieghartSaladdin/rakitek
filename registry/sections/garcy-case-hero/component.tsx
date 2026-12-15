"use client";

import { useRef } from "react";
import { CaseMedia } from "./CaseMedia";
import { CasePage } from "./CasePage";
import { CaseStudies } from "./CaseStudies";
import { PROJECTS } from "./content";
import { DEMO_CASES } from "./demo-cases";
import { reducedMotion } from "./dom";
import { FactList } from "./FactList";
import { useEngine } from "./scope";
import type { CaseStudy } from "./types";
import "./defaults.css";
import "./case.css";

/** The copied source markup (hero part of CasePage), for a host that runs its own orchestrator. */
export { CaseMedia, CasePage, CaseStudies, FactList };
export type { CaseStudy };

export interface GarcyCaseHeroProps {
  id?: string;
  /** Case study in the source's data shape (cover, intro, facts, title, logo panel). */
  project?: CaseStudy;
  regionLabel?: string;
  backLabel?: string;
  backHref?: string;
  /** Render inside its own fixed `.stage` frame like the source. Set false inside the stage-shell template. */
  stage?: boolean;
  /** Mount the copied engine (`project-pages.ts`): blocks pixel-resolve and rise in. */
  engine?: boolean;
  /** Back pill and Escape. Without it the reveal plays again. */
  onBack?: () => void;
}

export function GarcyCaseHero({
  id,
  project = DEMO_CASES[0],
  regionLabel = "Project details",
  backLabel = "Back",
  backHref = "#work",
  stage = true,
  engine = true,
  onBack,
}: GarcyCaseHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const back = useRef(onBack);
  back.current = onBack;
  useEngine(ref, () => {
    if (!engine) return;
    PROJECTS.splice(0, PROJECTS.length, project);
    // Same hand-off as the source orchestrator: start(slug) on open, closeProject on back.
    const pages = import("./project-pages").then(({ createProjectPages }) => {
      const p = createProjectPages(reducedMotion(), () => (back.current ? back.current() : p.start(project.slug)));
      p.start(project.slug);
      return p;
    });
    return () => { pages.then((p) => p.reset()); };
  });
  const scene = <CaseStudies id={id} PROJECTS={[project]} labels={{ region: regionLabel, back: backLabel, backHref }} />;
  return (
    <div ref={ref} data-garcy="" style={{ display: "contents" }}>
      {stage ? <div className="stage" data-phase="case">{scene}</div> : scene}
    </div>
  );
}

export default GarcyCaseHero;
