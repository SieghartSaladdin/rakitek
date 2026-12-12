import { Fragment } from "react";
import type { CaseBlock, CaseStudy, Fact, Media } from "./types";

/** The source's CaseMedia: image or looping video; deferred sources are resolved by the case engine on open. */
export function CaseMedia({ media, eager = false, deferred = true }: { media: Media; eager?: boolean; deferred?: boolean }) {
  const style = { objectPosition: media.position ?? "center" };
  if (media.kind === "video") {
    return <video width={media.width} height={media.height} muted loop playsInline preload="none" data-src={media.src} data-defer-poster={media.poster} aria-label={media.label} style={style} />;
  }
  const source = deferred ? { "data-defer-src": media.src } : { src: media.src };
  return <img {...source} alt={media.alt} width={media.width} height={media.height} sizes={media.sizes} decoding="async" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} style={style} />;
}

export function FactList({ facts, className }: { facts: Fact[]; className?: string }) {
  return (
    <dl className={className}>
      {facts.map(([label, value], i) => (
        <Fragment key={i}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </Fragment>
      ))}
    </dl>
  );
}

/** First viewport of a case page: cover, description panel and logo panel. */
export function CaseHero({ project, active = false }: { project: CaseStudy; active?: boolean }) {
  const { logo } = project;
  return (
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
        {logo.src ? <img {...(active ? { src: logo.src } : { "data-defer-src": logo.src })} alt={logo.alt} style={{ width: logo.width ?? undefined }} /> : <p>{logo.text}</p>}
      </div>
    </div>
  );
}

function Block({ block }: { block: CaseBlock }) {
  switch (block.type) {
    case "row":
      return <div className={`case-row ${block.variant}`}>{block.blocks.map((b, i) => <Block key={i} block={b} />)}</div>;
    case "wide":
      return <figure className="case-block case-wide"><CaseMedia media={block.media} /></figure>;
    case "panel":
      return (
        <div className={`case-block case-panel${block.light ? " case-panel-light" : ""}`}>
          <p>{block.text}</p>
          {block.heading && <h2>{block.heading}</h2>}
        </div>
      );
    case "paragraph":
      return <section className="case-block case-paragraph"><p>{block.text}</p></section>;
  }
}

/** Everything under the hero: the block rows and the closing footer with facts and credits. */
export function CaseBody({ project, returnLabel, returnIcon, returnHref, creditsLabel }: { project: CaseStudy; returnLabel: string; returnIcon: string; returnHref: string; creditsLabel: string }) {
  return (
    <>
      {project.blocks.map((block, i) => <Block key={i} block={block} />)}
      <footer className="case-footer">
        <div className="case-footer-copy">
          <p>{project.closing}</p>
          <a className="case-return" href={returnHref}>
            <img src={returnIcon} alt="" width={15.76} height={15.76} />
            <span>{returnLabel}</span>
          </a>
        </div>
        <div className="case-footer-details">
          <FactList className="case-meta" facts={project.footerFacts} />
          {project.credits && (
            <section className="case-credits" aria-label={creditsLabel}>
              <h2>{creditsLabel}</h2>
              <FactList facts={project.credits} />
            </section>
          )}
        </div>
      </footer>
    </>
  );
}
