import { createContext, useContext } from "react";
import type { CaseStudy } from "./types";
import { CaseBlocks } from "./CaseBlocks";
import { FactList } from "./FactList";

/** Footer texts and the return link, provided by the component wrapper. */
export const CaseLabels = createContext({ returnHref: "", returnIcon: "", returnLabel: "", credits: "" });

type Props = {
  project: CaseStudy;
  /** The landing project paints its hero immediately (no deferred sources). */
  active?: boolean;
};

export function CasePage({ project, active = false }: Props) {
  const labels = useContext(CaseLabels);
  return (
    <article className="case-page" data-case={project.slug} hidden={!active}>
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
