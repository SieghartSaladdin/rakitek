"use client";

import { useRef, type RefObject } from "react";
import { CaseHero } from "./case-markup";
import { PROJECTS } from "./content";
import { DEMO_CASES } from "./demo-cases";
import { reducedMotion } from "./dom";
import { useEngine } from "./scope";
import type { CaseStudy } from "./types";
import "./defaults.css";
import "./case.css";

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
  /** Only the hero grid, for a parent that renders the case region itself (the demo page). No engine. */
  bare?: boolean;
  /** Mount the copied engine (`project-pages.ts`): blocks pixel-resolve and rise in. */
  engine?: boolean;
  /** Back pill and Escape. Without it the reveal plays again. */
  onBack?: () => void;
}

function GarcyCaseHeroMarkup({
  id,
  project = DEMO_CASES[0],
  regionLabel = "Project details",
  backLabel = "Back",
  backHref = "#work",
  stage = true,
  bare = false,
  engine = true,
  onBack,
}: GarcyCaseHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const back = useRef(onBack);
  back.current = onBack;

  useEngine(ref, () => {
    if (!engine || bare) return;
    PROJECTS.splice(0, PROJECTS.length, project);
    // Same hand-off as the source orchestrator: start(slug) on open, closeProject on back.
    const pages = import("./project-pages").then(({ createProjectPages }) => {
      const p = createProjectPages(reducedMotion(), () => (back.current ? back.current() : p.start(project.slug)));
      p.start(project.slug);
      return p;
    });
    return () => { pages.then((p) => p.reset()); };
  });

  if (bare) return <CaseHero project={project} />;
  const region = (
    <section ref={stage ? undefined : ref} id={id} className="case-studies" aria-label={regionLabel} tabIndex={-1} hidden inert>
      <a className="case-back" href={backHref}>
        ← <span>{backLabel}</span>
      </a>
      <article className="case-page" data-case={project.slug} hidden>
        <CaseHero project={project} />
      </article>
    </section>
  );
  if (!stage) return region;
  return (
    <div ref={ref as RefObject<HTMLDivElement>} className="stage" data-phase="case">
      {region}
    </div>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyCaseHero(props: GarcyCaseHeroProps) {
  // `bare` renders inside a parent case region that already sits in a [data-garcy] root (the demo page).
  if (props.bare) return <GarcyCaseHeroMarkup {...props} />;
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyCaseHeroMarkup {...props} />
    </div>
  );
}

export default GarcyCaseHero;
