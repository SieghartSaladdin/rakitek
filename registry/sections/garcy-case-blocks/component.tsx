"use client";

import { Fragment, useEffect, useRef } from "react";
import { caseRevealer, revealOnScroll } from "./reveal";
import styles from "./styles.module.css";
import type { GarcyCaseBlock, GarcyCaseFact, GarcyCaseMedia } from "./types";

export type { GarcyCaseBlock, GarcyCaseFact, GarcyCaseMedia };
/** The same mosaic-and-rise reveal, for hosts that stage other case blocks (e.g. a case hero). */
export { caseRevealer };

export interface GarcyCaseBlocksProps {
  id?: string;
  /** standalone keeps a 4px paper margin; page sits edge to edge inside a scrolling case page. */
  layout?: "standalone" | "page";
  ariaLabel?: string;
  blocks: GarcyCaseBlock[];
  /** Closing statement; blank lines become paragraph gaps. */
  closing?: string;
  returnLabel?: string;
  returnHref?: string;
  facts?: GarcyCaseFact[];
  creditsTitle?: string;
  credits?: GarcyCaseFact[];
  showFooter?: boolean;
}

function Media({ media }: { media: GarcyCaseMedia }) {
  const style = { objectPosition: media.position ?? "center" };
  if (media.kind === "video") return <video src={media.src} poster={media.poster} muted loop playsInline autoPlay aria-label={media.label} style={style} />;
  return <img src={media.src} alt={media.alt} loading="lazy" decoding="async" style={style} />;
}

function Facts({ facts, className }: { facts: GarcyCaseFact[]; className: string }) {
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

function Block({ block }: { block: GarcyCaseBlock }) {
  if (block.type === "row") {
    return (
      <div className={`${styles.row} ${styles[block.variant ?? "even"] ?? ""}`}>
        {block.blocks.map((b, i) => (
          <Block key={i} block={b} />
        ))}
      </div>
    );
  }
  if (block.type === "wide") {
    return (
      <figure className={`${styles.block} ${styles.wide}`}>
        <Media media={block.media} />
      </figure>
    );
  }
  if (block.type === "panel") {
    return (
      <div className={`${styles.block} ${styles.panel} ${block.light ? styles.panelLight : ""}`}>
        <p>{block.text}</p>
        {block.heading && <h2>{block.heading}</h2>}
      </div>
    );
  }
  return (
    <section className={`${styles.block} ${styles.paragraph}`}>
      <p>{block.text}</p>
    </section>
  );
}

export function GarcyCaseBlocks({
  id,
  layout = "standalone",
  ariaLabel = "Project story",
  blocks,
  closing,
  returnLabel = "Back to projects",
  returnHref = "#work",
  facts = [],
  creditsTitle = "Credits",
  credits = [],
  showFooter = true,
}: GarcyCaseBlocksProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  useEffect(() => (rootRef.current ? revealOnScroll(rootRef.current, `.${styles.block}`) : undefined), [blocks]);

  return (
    <section ref={rootRef} id={id} className={`${styles.blocks} ${layout === "page" ? styles.page : ""}`} aria-label={ariaLabel}>
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
      {showFooter && (
        <footer className={styles.footer}>
          <div className={styles.footerCopy}>
            {closing && <p>{closing}</p>}
            <a className={styles.return} href={returnHref}>
              <svg width="15.76" height="15.76" viewBox="0 0 15.76 15.76" fill="none" aria-hidden="true">
                <circle cx="7.88" cy="7.88" r="7.62" stroke="currentColor" strokeWidth=".53" />
                <path d="M3.52 7.88h8.2M7.6 3.6l4.28 4.28L7.6 12.16" stroke="currentColor" strokeWidth=".53" />
              </svg>
              <span>{returnLabel}</span>
            </a>
          </div>
          <div>
            {facts.length > 0 && <Facts facts={facts} className={styles.meta} />}
            {credits.length > 0 && (
              <section className={styles.credits} aria-label={creditsTitle}>
                <h2>{creditsTitle}</h2>
                <Facts facts={credits} className={styles.creditList} />
              </section>
            )}
          </div>
        </footer>
      )}
    </section>
  );
}

export default GarcyCaseBlocks;
