"use client";

import { useRef } from "react";
import { ICONS } from "./assets";
import { DEMO_PROJECTS } from "./demo-projects";
import { $, reducedMotion } from "./dom";
import { createDome } from "./dome";
import type { DomeProject } from "./ProjectCard";
import { ProjectsDome } from "./ProjectsDome";
import { useEngine } from "./scope";
import "./defaults.css";
import "./projects.css";

/** The copied source markup, for a host that runs its own orchestrator (the demo page). */
export { ProjectsDome };

/** `id` matches the tile (`data-project`) the visitor opens. */
export type GarcyDomeProject = DomeProject;

export interface GarcyProjectDomeProps {
  id?: string;
  /** Source cards, cloned into the wrapped grid (the source shows 13). */
  projects?: GarcyDomeProject[];
  title?: string;
  helpText?: string;
  navLabel?: string;
  backLabel?: string;
  nextLabel?: string;
  /** Render inside its own fixed `.stage` frame like the source. Set false inside the stage-shell template. */
  stage?: boolean;
  /** Mount the copied engine (`dome.ts`). */
  engine?: boolean;
  onBack?: () => void;
  /** After the tiles fly out. Without it they fly back in. */
  onNext?: () => void;
  /** After the zoom into a pressed tile. Without it the gallery returns. */
  onOpenProject?: (project: GarcyDomeProject) => void;
}

export function GarcyProjectDome({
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
  const ref = useRef<HTMLDivElement>(null);
  const on = useRef({ onBack, onNext, onOpenProject });
  on.current = { onBack, onNext, onOpenProject };
  useEngine(ref, () => {
    if (!engine) return;
    // Same hand-offs as the source orchestrator (start, leave, openProject).
    const dome = createDome(reducedMotion(), async (projectId, card) => {
      const project = projects.find((p) => p.id === projectId);
      if (!project) return;
      await dome.openProject(card);
      if (on.current.onOpenProject) on.current.onOpenProject(project);
      else dome.start();
    });
    $(".projects-back").addEventListener("click", () => on.current.onBack?.());
    $(".projects-next").addEventListener("click", async () => {
      await dome.leave();
      if (on.current.onNext) on.current.onNext();
      else dome.start();
    });
    dome.start();
    return () => dome.reset();
  });
  const scene = <ProjectsDome id={id} PROJECTS={projects} labels={{ title, help: helpText, nav: navLabel, back: backLabel, next: nextLabel }} media={ICONS} />;
  return (
    <div ref={ref} data-garcy="" style={{ display: "contents" }}>
      {stage ? <div className="stage" data-phase="projects">{scene}</div> : scene}
    </div>
  );
}

export default GarcyProjectDome;
