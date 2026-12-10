"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { GarcyGlassButton } from "@registry/ui/garcy-glass-button/component";
import { GarcyProjectTile } from "@registry/ui/garcy-project-tile/component";
import { runDome, type DomeControl, type DomeTile } from "./dome";
import { gridCell, poolSize, tileMetrics } from "./dome-math";
import styles from "./styles.module.css";

export interface GarcyDomeProject {
  name: string;
  services?: string[];
  imageSrc?: string;
  imageAlt?: string;
  href: string;
}

export interface GarcyProjectDomeProps {
  id?: string;
  layout?: "standalone" | "scene";
  projects: GarcyDomeProject[];
  title?: string;
  helpText?: string;
  navLabel?: string;
  viewLabel?: string;
  backLabel?: string;
  continueLabel?: string;
  showControls?: boolean;
  onBack?: () => void;
  onContinue?: () => void;
  /** Called when a tile is pressed, before the zoom into it starts. */
  onProjectPress?: (project: GarcyDomeProject) => void;
  /** Called instead of following the project link. */
  onProjectOpen?: (project: GarcyDomeProject) => void;
  /** Continue flies the tiles out and opening a project zooms into its tile before the callbacks run. */
  exitAnimation?: boolean;
  /** false fades the whole gallery out (500ms), e.g. while a host swaps scenes beneath it. */
  visible?: boolean;
}

/** A link that only changes the hash keeps this document, so the zoomed-in gallery would stay on screen. */
function samePageHash(href: string) {
  const url = new URL(href, window.location.href);
  const here = window.location;
  return Boolean(url.hash) && url.origin === here.origin && url.pathname === here.pathname && url.search === here.search;
}

export function GarcyProjectDome({
  id,
  layout = "standalone",
  projects,
  title = "Selected projects",
  helpText = "Drag or scroll in any direction to explore the gallery. Arrow keys move it, Home resets the view.",
  navLabel = "Project gallery navigation",
  viewLabel = "View",
  backLabel = "Back",
  continueLabel = "Continue",
  showControls = true,
  onBack,
  onContinue,
  onProjectPress,
  onProjectOpen,
  exitAnimation = true,
  visible = true,
}: GarcyProjectDomeProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const surfaceRef = useRef<HTMLDivElement | null>(null);
  const tileRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [pool, setPool] = useState<{ columns: number; rows: number; scale: number } | null>(null);
  const [shown, setShown] = useState(false);
  const controlRef = useRef<DomeControl | null>(null);
  const busyRef = useRef(false);
  /** Bumped to run the gallery again (tiles fly back in) after a same-page link nobody handled. */
  const [run, setRun] = useState(0);
  const handlers = useRef({ onProjectPress, onProjectOpen });
  handlers.current = { onProjectPress, onProjectOpen };

  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !projects.length) return;
    const fit = () => {
      const next = poolSize(root.clientWidth, root.clientHeight, projects.length);
      const scale = tileMetrics(root.clientWidth).cardWidth / 458;
      setPool((cur) => (cur && cur.columns === next.columns && cur.rows === next.rows && cur.scale === scale ? cur : { ...next, scale }));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [projects.length]);

  const cells = useMemo(
    () =>
      pool
        ? Array.from({ length: pool.rows * pool.columns }, (_, i) => {
            const column = (i % pool.columns) - Math.floor(pool.columns / 2);
            const line = Math.floor(i / pool.columns) - Math.floor(pool.rows / 2);
            return { column, line, project: projects[gridCell(column, line, projects.length)] };
          })
        : [],
    [pool, projects],
  );

  useEffect(() => {
    const root = rootRef.current;
    const surface = surfaceRef.current;
    if (!pool || !root || !surface) return;
    // Undo a previous zoom (scale + drop); CSS fades and transitions stay untouched.
    for (const animation of [...root.getAnimations(), ...surface.getAnimations()]) {
      if (!(animation instanceof CSSTransition) && !(animation instanceof CSSAnimation)) animation.cancel();
    }
    surface.style.transformOrigin = "";
    const tiles: DomeTile[] = cells
      .map((cell, i) => ({ card: tileRefs.current[i] as HTMLElement, image: tileRefs.current[i]?.querySelector("img") ?? null, column: cell.column, line: cell.line }))
      .filter((t) => t.card);
    const control = runDome(root, surface, tiles, pool.columns, pool.rows, async (card) => {
      const project = cells[Number(card.dataset.index)]?.project;
      if (!project || busyRef.current) return;
      busyRef.current = true;
      const { onProjectPress: press, onProjectOpen: open } = handlers.current;
      press?.(project);
      if (exitAnimation) await control.open(card);
      if (open) return open(project);
      window.location.assign(project.href);
      if (samePageHash(project.href)) setRun((n) => n + 1);
    });
    controlRef.current = control;
    busyRef.current = false;
    return () => control.dispose();
  }, [pool, cells, exitAnimation, run]);

  const next = async () => {
    if (busyRef.current) return;
    busyRef.current = true;
    if (exitAnimation) await controlRef.current?.leave();
    onContinue?.();
  };

  return (
    <section ref={rootRef} id={id} className={`${styles.projects} ${styles[layout]} ${shown && visible ? styles.shown : ""} ${visible ? "" : styles.hiding}`} aria-label={title} aria-describedby={id ? `${id}-help` : undefined} tabIndex={0}>
      <h2 className={styles.srOnly}>{title}</h2>
      <p id={id ? `${id}-help` : undefined} className={styles.srOnly}>
        {helpText}
      </p>
      <div ref={surfaceRef} className={styles.surface}>
        {cells.map((cell, i) => (
          <GarcyProjectTile
            key={`${cell.column}:${cell.line}`}
            ref={(node) => {
              tileRefs.current[i] = node;
              node?.setAttribute("data-dome-tile", "");
              node?.setAttribute("data-index", String(i));
              node?.setAttribute("aria-label", `${viewLabel} ${cell.project.name}`);
            }}
            className={styles.tile}
            variant="dome"
            width="var(--project-width)"
            scale={pool?.scale ?? 1}
            name={cell.project.name}
            services={cell.project.services}
            imageSrc={cell.project.imageSrc}
            imageAlt={cell.project.imageAlt ?? cell.project.name}
            href={cell.project.href}
          />
        ))}
      </div>
      {showControls && (
        <nav className={styles.controls} aria-label={navLabel}>
          <GarcyGlassButton label={backLabel} tone="smoke" icon="arrow-left" iconPosition="start" onClick={onBack} />
          <GarcyGlassButton label={continueLabel} tone="mist" icon="arrow-right" onClick={() => void next()} />
        </nav>
      )}
    </section>
  );
}

export default GarcyProjectDome;
