"use client";

import { useMemo, useState } from "react";
import { LocoShuffleText } from "@registry/ui/loco-shuffle-text/component";
import { LocoRuledButton } from "@registry/ui/loco-ruled-button/component";
import {
  DEFAULT_WORK_INTRO,
  DEFAULT_WORK_PROJECTS,
  type LocoWorkProject,
} from "./default-data";
import styles from "./styles.module.css";

export type { LocoWorkProject };

export interface LocoWorkArchiveProps {
  id?: string;
  intro?: string;
  projects?: LocoWorkProject[];
  showFilters?: boolean;
  allFilterLabel?: string;
  allFilterHeading?: string;
  closeFilterLabel?: string;
  caseStudyLabel?: string;
  visitWebsiteLabel?: string;
  openRowPrefix?: string;
  closeRowPrefix?: string;
  rowPreviewSuffix?: string;
  initialOpenSlug?: string | null;
}

export function LocoWorkArchive({
  id,
  intro = DEFAULT_WORK_INTRO,
  projects = DEFAULT_WORK_PROJECTS,
  showFilters = true,
  allFilterLabel = "All",
  allFilterHeading = "All projects",
  closeFilterLabel = "× Close",
  caseStudyLabel = "Case Study",
  visitWebsiteLabel = "Visit website",
  openRowPrefix = "Open",
  closeRowPrefix = "Close",
  rowPreviewSuffix = "preview",
  initialOpenSlug = null,
}: LocoWorkArchiveProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(allFilterLabel);
  const [filterOpen, setFilterOpen] = useState(false);
  const [openSlug, setOpenSlug] = useState<string | null>(initialOpenSlug);

  const filters = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) {
      for (const c of p.categories) {
        counts.set(c, (counts.get(c) ?? 0) + 1);
      }
    }
    return [
      { key: allFilterLabel, displayName: allFilterHeading, qty: projects.length },
      ...[...counts.entries()].map(([cat, qty]) => ({
        key: cat,
        displayName: cat,
        qty,
      })),
    ];
  }, [projects, allFilterLabel, allFilterHeading]);

  const activeFilter = filters.find((f) => f.key === selectedCategory) ?? filters[0];

  const filteredProjects = useMemo(() => {
    if (selectedCategory === allFilterLabel) return projects;
    return projects.filter((p) => p.categories.includes(selectedCategory));
  }, [projects, selectedCategory, allFilterLabel]);

  return (
    <section id={id} className={styles.section}>
      <div className={styles.head}>
        <div className={styles.desc}>
          <h1 className={styles.descText}>{intro}</h1>
        </div>

        {showFilters && (
          <div className={styles.filters}>
            <button
              type="button"
              className={styles.toggler}
              aria-expanded={filterOpen}
              aria-controls={`${id ?? "loco-work"}-filters`}
              onClick={() => setFilterOpen((o) => !o)}
            >
              {!filterOpen ? (
                <span>
                  <span>{`↕ ${activeFilter.displayName}`}</span>
                  <sup className={styles.togglerSup}>
                    {String(activeFilter.qty).padStart(2, "0")}
                  </sup>
                </span>
              ) : (
                <span>{closeFilterLabel}</span>
              )}
            </button>

            {filterOpen && (
              <div className={styles.filterContent} id={`${id ?? "loco-work"}-filters`}>
                <div>
                  {filters.map((filter) => (
                    <button
                      key={filter.key}
                      type="button"
                      className={`${styles.filterItem}${
                        selectedCategory === filter.key ? ` ${styles.filterItemActive}` : ""
                      }`}
                      onClick={() => {
                        setSelectedCategory(filter.key);
                        setFilterOpen(false);
                        setOpenSlug(null);
                      }}
                    >
                      {filter.key}
                      <sup className={styles.filterItemSup}>
                        {String(filter.qty).padStart(2, "0")}
                      </sup>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className={styles.list}>
        {filteredProjects.map((project, idx) => {
          const isOpen = openSlug === project.slug;
          return (
            <article
              key={`${project.slug}-${idx}`}
              className={`${styles.item}${isOpen ? ` ${styles.itemOpened}` : ""}`}
            >
              <header className={styles.itemHead}>
                <span className={styles.headTitle}>
                  <LocoShuffleText text={project.title} />
                </span>
                <span className={styles.headSummary}>
                  <LocoShuffleText text={project.summary} />
                </span>
                <span className={styles.headLocation}>
                  <span className={styles.headLocationText}>{project.location}</span>
                </span>

                <button
                  type="button"
                  className={styles.headBtn}
                  aria-expanded={isOpen}
                  onClick={() => setOpenSlug(isOpen ? null : project.slug)}
                >
                  <span className={styles.srOnly}>
                    {isOpen
                      ? `${closeRowPrefix} ${project.title}`
                      : `${openRowPrefix} ${project.title} ${rowPreviewSuffix}`}
                  </span>
                </button>

                {project.thumbnailUrl && (
                  <div className={styles.headVisual}>
                    <img
                      className={styles.img}
                      alt={project.title}
                      width={300}
                      height={189}
                      src={project.thumbnailUrl}
                      loading="lazy"
                    />
                  </div>
                )}
              </header>

              {isOpen && (
                <div className={styles.contentInner}>
                  <div className={styles.visual}>
                    {project.thumbnailUrl && (
                      <img className={styles.img} alt={project.title} src={project.thumbnailUrl} />
                    )}
                  </div>

                  <div className={styles.gallery}>
                    {project.previewImageUrl && (
                      <img className={styles.img} alt={project.title} src={project.previewImageUrl} />
                    )}
                  </div>

                  <p className={styles.description}>{project.description}</p>

                  <ul className={styles.categories}>
                    {project.categories.map((cat) => (
                      <li key={cat}>{cat}</li>
                    ))}
                  </ul>

                  <div className={styles.notes}>
                    <span>{project.year}</span>
                    <span>{project.location}</span>
                  </div>

                  <div className={styles.actions}>
                    {project.caseStudyHref && (
                      <LocoRuledButton
                        label={caseStudyLabel}
                        href={project.caseStudyHref}
                        icon="→"
                        fullWidth
                      />
                    )}
                    {project.websiteUrl && (
                      <LocoRuledButton
                        label={visitWebsiteLabel}
                        href={project.websiteUrl}
                        icon="↗"
                        external={project.websiteUrl.startsWith("http")}
                        fullWidth
                      />
                    )}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
