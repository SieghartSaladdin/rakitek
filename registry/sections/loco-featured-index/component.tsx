"use client";

import { useState, type MouseEvent } from "react";
import { LocoShuffleText } from "@registry/ui/loco-shuffle-text/component";
import styles from "./styles.module.css";

export interface LocoFeaturedItem {
  id: string;
  fullTitle: string;
  leftWord: string;
  rightWord?: string;
  href: string;
  thumbnail?: string;
  linkAriaLabel?: string;
}

export interface LocoFeaturedIndexProps {
  id?: string;
  heading?: string;
  showHeading?: boolean;
  items?: LocoFeaturedItem[];
  showAllCta?: boolean;
  allCtaLabel?: string;
  allCtaHref?: string;
  allCtaAriaLabel?: string;
  defaultItemAriaLabel?: string;
  borderBottom?: boolean;
  onItemClick?: (href: string, event: MouseEvent<HTMLAnchorElement>) => void;
}

const DEFAULT_ITEMS: LocoFeaturedItem[] = [
  {
    id: "solaris",
    fullTitle: "Solaris",
    leftWord: "Solaris",
    rightWord: "",
    href: "#work-solaris",
    thumbnail: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=480&q=80",
  },
  {
    id: "northstar-collective",
    fullTitle: "Northstar Collective",
    leftWord: "Northstar",
    rightWord: "Collective",
    href: "#work-northstar",
    thumbnail: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=480&q=80",
  },
  {
    id: "the-harbor-house",
    fullTitle: "The Harbor House",
    leftWord: "The",
    rightWord: "Harbor House",
    href: "#work-harbor",
    thumbnail: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=480&q=80",
  },
  {
    id: "verve",
    fullTitle: "Verve",
    leftWord: "Verve",
    rightWord: "",
    href: "#work-verve",
    thumbnail: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=480&q=80",
  },
  {
    id: "apex-motors",
    fullTitle: "Apex Motors",
    leftWord: "Apex",
    rightWord: "Motors",
    href: "#work-apex",
    thumbnail: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=480&q=80",
  },
];

export function LocoFeaturedIndex({
  id,
  heading = "Featured work",
  showHeading = true,
  items = DEFAULT_ITEMS,
  showAllCta = true,
  allCtaLabel = "All Work",
  allCtaHref = "#all-work",
  allCtaAriaLabel = "See all projects",
  defaultItemAriaLabel = "Read more about this project",
  borderBottom = true,
  onItemClick,
}: LocoFeaturedIndexProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id={id} className={styles.section}>
      {showHeading && <h2 className={styles.heading}>{heading}</h2>}

      <ul className={`${styles.list}${!borderBottom ? ` ${styles.listNoBorderBottom}` : ""}`}>
        {items.map((project) => {
          const isDimmed = hoveredId !== null && hoveredId !== project.id;
          return (
            <li
              key={project.id}
              className={`${styles.item}${isDimmed ? ` ${styles.inactive}` : ""}`}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <h3 className={styles.srOnly}>{project.fullTitle}</h3>

              <div aria-hidden="true" className={styles.title}>
                <LocoShuffleText
                  text={project.leftWord}
                  className={`${styles.word} ${styles.wordLeft}`}
                />
                <div className={styles.visual}>
                  <span
                    className={styles.visualInner}
                    style={
                      project.thumbnail
                        ? { backgroundImage: `url('${project.thumbnail}')` }
                        : undefined
                    }
                  >
                    {project.thumbnail && (
                      <img
                        className={styles.visualImg}
                        alt=""
                        width={300}
                        height={189}
                        src={project.thumbnail}
                        loading="lazy"
                      />
                    )}
                  </span>
                </div>
                {project.rightWord ? (
                  <LocoShuffleText
                    text={project.rightWord}
                    className={`${styles.word} ${styles.wordRight}`}
                  />
                ) : (
                  <span className={`${styles.word} ${styles.wordRight}`} />
                )}
              </div>

              <a
                href={project.href}
                className={styles.link}
                onClick={onItemClick ? (e) => onItemClick(project.href, e) : undefined}
              >
                {project.linkAriaLabel ?? defaultItemAriaLabel}
              </a>
            </li>
          );
        })}

        {showAllCta && (
          <li
            className={`${styles.item}${
              hoveredId !== null && hoveredId !== "__all__" ? ` ${styles.inactive}` : ""
            }`}
            onMouseEnter={() => setHoveredId("__all__")}
            onMouseLeave={() => setHoveredId(null)}
          >
            <h3 className={styles.srOnly}>{allCtaLabel}</h3>
            <div aria-hidden="true" className={styles.title}>
              <span className={styles.ctaPulse} />
              <LocoShuffleText text={allCtaLabel} className={styles.word} />
              <span className={styles.ctaPulse} />
            </div>
            <a
              href={allCtaHref}
              className={styles.link}
              onClick={onItemClick ? (e) => onItemClick(allCtaHref, e) : undefined}
            >
              {allCtaAriaLabel}
            </a>
          </li>
        )}
      </ul>
    </section>
  );
}
