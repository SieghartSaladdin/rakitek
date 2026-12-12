"use client";

import { Fragment, useId, useRef, type RefObject } from "react";
import { ICONS } from "./assets";
import { DEMO_PROJECTS } from "./demo-projects";
import { $, reducedMotion } from "./dom";
import { createDome } from "./dome";
import { useEngine } from "./scope";
import "./defaults.css";
import "./projects.css";

export interface GarcyDomeProject {
  /** Matches the tile (`data-project`) the visitor opens. */
  id: string;
  name: string;
  services: string[];
  imageSrc: string;
  href: string;
}

export interface GarcyProjectDomeProps {
  id?: string;
  /** Source cards, cloned into the wrapped grid (the source shows 13). */
  projects?: GarcyDomeProject[];
  title?: string;
  helpText?: string;
  navLabel?: string;
  backLabel?: string;
  nextLabel?: string;
  /** Render inside its own fixed `.stage` frame like the source. Set false inside the stage-shell template or the demo page. */
  stage?: boolean;
  /** Mount the copied engine (`dome.ts`). The demo page sets false and drives it from its own orchestrator. */
  engine?: boolean;
  onBack?: () => void;
  /** After the tiles fly out. Without it they fly back in. */
  onNext?: () => void;
  /** After the zoom into a pressed tile. Without it the gallery returns. */
  onOpenProject?: (project: GarcyDomeProject) => void;
}

function GarcyProjectDomeMarkup({
  id,
  projects = DEMO_PROJECTS,
  title = "Selected projects",
  helpText = "Drag or scroll in any direction to explore the infinite project gallery. Arrow keys move the gallery. Home resets the view. Use Back to return to the tornado.",
  navLabel = "Project gallery navigation",
  backLabel = "Back",
  nextLabel = "Continue",
  stage = true,
  engine = true,
  onBack,
  onNext,
  onOpenProject,
}: GarcyProjectDomeProps) {
  const ref = useRef<HTMLElement>(null);
  const helpId = useId();
  const on = useRef({ onBack, onNext, onOpenProject });
  on.current = { onBack, onNext, onOpenProject };

  useEngine(ref, (root) => {
    if (!engine) return;
    const reduced = reducedMotion();
    const section = root.matches(".projects") ? root : $(".projects", root);
    // Same hand-offs as the source orchestrator (start, leave, openProject).
    const dome = createDome(reduced, async (projectId, card) => {
      const project = projects.find((p) => p.id === projectId);
      if (!project) return;
      await dome.openProject(card);
      if (on.current.onOpenProject) on.current.onOpenProject(project);
      else dome.start();
    });
    $(".projects-back", section).addEventListener("click", () => on.current.onBack?.());
    $(".projects-next", section).addEventListener("click", async () => {
      await dome.leave();
      if (on.current.onNext) on.current.onNext();
      else dome.start();
    });
    dome.start();
    return () => dome.reset();
  });

  const scene = (
    <section ref={stage ? undefined : ref} id={id} className="projects" aria-label={title} aria-describedby={helpId} tabIndex={0} aria-hidden="true" inert>
      <h2 className="sr-only">{title}</h2>
      <p id={helpId} className="sr-only">
        {helpText}
      </p>
      <div className="project-source sr-only" aria-hidden="true">
        {projects.map((project) => (
          <a className="project-card" data-project={project.id} href={project.href} key={project.id}>
            <img data-defer-src={project.imageSrc} alt={project.name} loading="lazy" decoding="async" width={458} height={498} />
            <div className="project-caption">
              <h3>{project.name}</h3>
              <p className="project-services">
                {project.services.map((line, i) => (
                  <Fragment key={i}>
                    {i > 0 && <br />}
                    {line}
                  </Fragment>
                ))}
              </p>
            </div>
          </a>
        ))}
      </div>
      <div className="dome-surface" />
      <nav className="project-controls" aria-label={navLabel}>
        <button className="projects-back" type="button">
          <img src={ICONS.back} alt="" width={10} height={10} />
          {backLabel}
        </button>
        <button className="projects-next" type="button">
          {nextLabel}
          <img src={ICONS.forward} alt="" width={10} height={10} />
        </button>
      </nav>
    </section>
  );
  if (!stage) return scene;
  return (
    <div ref={ref as RefObject<HTMLDivElement>} className="stage" data-phase="projects">
      {scene}
    </div>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyProjectDome(props: GarcyProjectDomeProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyProjectDomeMarkup {...props} />
    </div>
  );
}

export default GarcyProjectDome;
