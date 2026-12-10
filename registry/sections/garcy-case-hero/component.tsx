"use client";

import { Fragment } from "react";
import styles from "./styles.module.css";

export type GarcyFact = [label: string, value: string];

export interface GarcyCaseHeroProps {
  id?: string;
  /** standalone renders its own rounded paper stage; page sits inside a scrolling case page. */
  layout?: "standalone" | "page";
  coverSrc?: string;
  coverVideoSrc?: string;
  coverAlt?: string;
  /** Short intro; blank lines become paragraph gaps. */
  intro: string;
  facts?: GarcyFact[];
  title: string;
  subtitle?: string;
  logoSrc?: string;
  logoAlt?: string;
  /** CSS width of the logo image, e.g. "334px". */
  logoWidth?: string;
  /** Text shown in the logo panel when no logo image is given. */
  logoText?: string;
  /** Any CSS colour for the logo panel (brand colour of the project). */
  logoBackground?: string;
  showLogo?: boolean;
  backLabel?: string;
  backHref?: string;
  showBack?: boolean;
  /** Pin the back pill to the viewport so it stays put while a host page scrolls. */
  fixedBack?: boolean;
}

export function GarcyCaseHero({
  id,
  layout = "standalone",
  coverSrc,
  coverVideoSrc,
  coverAlt = "",
  intro,
  facts = [],
  title,
  subtitle,
  logoSrc,
  logoAlt = "",
  logoWidth,
  logoText,
  logoBackground,
  showLogo = true,
  backLabel = "Back",
  backHref = "#work",
  showBack = true,
  fixedBack = false,
}: GarcyCaseHeroProps) {
  return (
    <section id={id} className={`${styles.wrap} ${styles[layout]}`} aria-label={title}>
      {showBack && (
        <a className={`${styles.back} ${fixedBack ? styles.fixedBack : ""}`} href={backHref}>
          <span aria-hidden="true">{"←"}</span> <span>{backLabel}</span>
        </a>
      )}
      <div className={`${styles.hero} ${showLogo ? "" : styles.noLogo}`}>
        <figure className={styles.cover}>
          {coverVideoSrc ? (
            <video src={coverVideoSrc} poster={coverSrc} muted loop playsInline autoPlay aria-label={coverAlt} />
          ) : (
            coverSrc && <img src={coverSrc} alt={coverAlt} fetchPriority="high" />
          )}
        </figure>
        <div className={styles.description}>
          <p className={styles.intro}>{intro}</p>
          {facts.length > 0 && (
            <dl className={styles.meta}>
              {facts.map(([label, value], i) => (
                <Fragment key={i}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </Fragment>
              ))}
            </dl>
          )}
          <h1 className={styles.title}>
            {title}
            {subtitle && <span>{subtitle}</span>}
          </h1>
        </div>
        {showLogo && (
          <div className={styles.logo} style={logoBackground ? { background: logoBackground } : undefined}>
            {logoSrc ? <img src={logoSrc} alt={logoAlt} style={logoWidth ? { width: logoWidth } : undefined} /> : <p>{logoText ?? title}</p>}
          </div>
        )}
      </div>
    </section>
  );
}

export default GarcyCaseHero;
