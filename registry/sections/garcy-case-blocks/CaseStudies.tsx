import type { Ref } from "react";
import { CasePage } from "./CasePage";

/** All case studies live in the stage; the engine reveals one at a time. */
export function CaseStudies({ ref, id, PROJECTS, activeSlug, labels }: { ref?: Ref<HTMLElement>; id?: string; PROJECTS: readonly Parameters<typeof CasePage>[0]["project"][]; activeSlug?: string; labels: { region: string; back: string; backHref: string } }) {
  return (
    <section ref={ref} data-rk-garcy="" id={id} className="case-studies" aria-label={labels.region} tabIndex={-1} hidden={!activeSlug} inert={!activeSlug || undefined}>
      <a className="case-back" href={labels.backHref}>
        ← <span>{labels.back}</span>
      </a>
      {PROJECTS.map((project) => (
        <CasePage key={project.slug} project={project} active={project.slug === activeSlug} />
      ))}
    </section>
  );
}
