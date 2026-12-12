"use client";

import { useRef, type RefObject } from "react";
import { ICONS } from "./assets";
import { CaseBody } from "./case-markup";
import { PROJECTS } from "./content";
import { DEMO_CASES } from "./demo-cases";
import { reducedMotion } from "./dom";
import { useEngine } from "./scope";
import type { CaseStudy } from "./types";
import "./defaults.css";
import "./case.css";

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
  /** Only the blocks and footer, for a parent that renders the case region itself (the demo page). No engine. */
  bare?: boolean;
  /** Mount the copied engine (`project-pages.ts`): blocks pixel-resolve and rise in as they scroll into view. */
  engine?: boolean;
  /** Back pill, "Back to projects" and Escape. Without it the page scrolls back up and reveals again. */
  onBack?: () => void;
}

function GarcyCaseBlocksMarkup({
  id,
  project = DEMO_CASES[0],
  regionLabel = "Project details",
  backLabel = "Back",
  returnLabel = "Back to projects",
  backHref = "#work",
  creditsLabel = "Credits",
  stage = true,
  bare = false,
  engine = true,
  onBack,
}: GarcyCaseBlocksProps) {
  const ref = useRef<HTMLElement>(null);
  const back = useRef(onBack);
  back.current = onBack;

  useEngine(ref, () => {
    if (!engine || bare) return;
    PROJECTS.splice(0, PROJECTS.length, project);
    const pages = import("./project-pages").then(({ createProjectPages }) => {
      const p = createProjectPages(reducedMotion(), () => (back.current ? back.current() : p.start(project.slug)));
      p.start(project.slug);
      return p;
    });
    return () => { pages.then((p) => p.reset()); };
  });

  const body = <CaseBody project={project} returnLabel={returnLabel} returnIcon={ICONS.back} returnHref={backHref} creditsLabel={creditsLabel} />;
  if (bare) return body;
  const region = (
    <section ref={stage ? undefined : ref} id={id} className="case-studies" aria-label={regionLabel} tabIndex={-1} hidden inert>
      <a className="case-back" href={backHref}>
        ← <span>{backLabel}</span>
      </a>
      <article className="case-page" data-case={project.slug} hidden>
        {body}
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
export function GarcyCaseBlocks(props: GarcyCaseBlocksProps) {
  // `bare` renders inside a parent case region that already sits in a [data-garcy] root (the demo page).
  if (props.bare) return <GarcyCaseBlocksMarkup {...props} />;
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyCaseBlocksMarkup {...props} />
    </div>
  );
}

export default GarcyCaseBlocks;
