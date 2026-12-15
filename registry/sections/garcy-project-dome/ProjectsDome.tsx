import type { Ref } from "react";
import { ProjectCard, type DomeProject } from "./ProjectCard";

/** Infinite dome gallery: source cards are cloned into warped tiles by the engine. */
export function ProjectsDome({ ref, id, PROJECTS, labels, media }: { ref?: Ref<HTMLElement>; id?: string; PROJECTS: readonly DomeProject[]; labels: Record<"title" | "help" | "nav" | "back" | "next", string>; media: Record<"back" | "forward", string> }) {
  return (
    <section ref={ref} data-rk-garcy="" id={id} className="projects" aria-label={labels.title} aria-describedby="dome-help" tabIndex={0} aria-hidden="true" inert>
      <h2 className="sr-only">{labels.title}</h2>
      <p id="dome-help" className="sr-only">
        {labels.help}
      </p>
      <div className="project-source sr-only" aria-hidden="true">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} deferred />
        ))}
      </div>
      <div className="dome-surface" />
      <nav className="project-controls" aria-label={labels.nav}>
        <button className="projects-back" type="button">
          <img src={media.back} alt="" width={10} height={10} />
          {labels.back}
        </button>
        <button className="projects-next" type="button">
          {labels.next}
          <img src={media.forward} alt="" width={10} height={10} />
        </button>
      </nav>
    </section>
  );
}
