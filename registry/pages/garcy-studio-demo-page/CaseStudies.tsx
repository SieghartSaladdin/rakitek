import { useStudio } from "./scenes";
import { CasePage } from "./CasePage";

/** All case studies live in the stage; the engine reveals one at a time. */
export function CaseStudies({ activeSlug }: { activeSlug?: string }) {
  const { projects: PROJECTS, labels } = useStudio();
  return (
    <section data-rk-garcy="" className="case-studies" aria-label={labels.region} tabIndex={-1} hidden={!activeSlug} inert={!activeSlug || undefined}>
      <a className="case-back" href="#work">
        ← <span>{labels.back}</span>
      </a>
      {PROJECTS.map((project) => (
        <CasePage key={project.slug} project={project} active={project.slug === activeSlug} />
      ))}
    </section>
  );
}
