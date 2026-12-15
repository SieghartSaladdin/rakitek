import { useContext } from "react";
import { CaseBlocks, CaseLabels, CaseMedia, FactList } from "@registry/sections/garcy-case-blocks/component";
import type { CaseStudy } from "./types";

type Props = {
  project: CaseStudy;
  /** The landing project paints its hero immediately (no deferred sources). */
  active?: boolean;
};

export function CasePage({ project, active = false }: Props) {
  const { logo } = project;
  const labels = useContext(CaseLabels);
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
      <CaseBlocks blocks={project.blocks} />
      <footer className="case-footer">
        <div className="case-footer-copy">
          <p>{project.closing}</p>
          <a className="case-return" href={labels.returnHref}>
            <img src={labels.returnIcon} alt="" width={15.76} height={15.76} />
            <span>{labels.returnLabel}</span>
          </a>
        </div>
        <div className="case-footer-details">
          <FactList className="case-meta" facts={project.footerFacts} />
          {project.credits && (
            <section className="case-credits" aria-label={labels.credits}>
              <h2>{labels.credits}</h2>
              <FactList facts={project.credits} />
            </section>
          )}
        </div>
      </footer>
    </article>
  );
}
