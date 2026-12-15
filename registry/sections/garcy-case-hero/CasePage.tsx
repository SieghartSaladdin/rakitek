import type { CaseStudy } from "./types";
import { CaseMedia } from "./CaseMedia";
import { FactList } from "./FactList";

type Props = {
  project: CaseStudy;
  /** The landing project paints its hero immediately (no deferred sources). */
  active?: boolean;
};

export function CasePage({ project, active = false }: Props) {
  const { logo } = project;
  return (
    <article className="case-page" data-case={project.slug} hidden={!active}>
      <div className="case-hero">
        <figure className="case-cover">
          <CaseMedia media={project.cover} eager deferred={!active} />
        </figure>
        <section className="case-description">
          <p className="case-intro">{project.intro}</p>
          <FactList className="case-meta" facts={project.facts} />
          <h1>
            {project.title}
            <span>{project.subtitle}</span>
          </h1>
        </section>
        <div className="case-logo" style={{ background: logo.background ?? undefined }}>
          {logo.src ? (
            <img
              {...(active ? { src: logo.src } : { "data-defer-src": logo.src })}
              alt={logo.alt}
              style={{ width: logo.width ?? undefined }}
            />
          ) : (
            <p>{logo.text}</p>
          )}
        </div>
      </div>
    </article>
  );
}
