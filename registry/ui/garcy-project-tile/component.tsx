"use client";

import { useRef } from "react";
import { DEMO_TILES } from "./demo-tiles";
import { useEngine } from "./scope";
import { bootServicePage } from "./service-page";
import { ServiceProjects, type CaseStudy } from "./ServiceProjects";
import "./defaults.css";
import "./projects.css";

/** `facts` may carry a ["Services", "…"] pair for the image alt, like the source; otherwise the service list is used. */
export type GarcyProjectTileItem = CaseStudy;

export interface GarcyProjectTileProps {
  /** Up to three share a row on wide screens (458:498 tiles), more scroll sideways. */
  projects?: GarcyProjectTileItem[];
  ariaLabel?: string;
  /** Pixel-resolve on scroll, cursor-inertia nudge and drag-to-scroll from the source service page engine. */
  engine?: boolean;
}

/** The source's portfolio tile rail (copied ServiceProjects): full-bleed 458:498 tiles with a darkening gradient, name and stacked service tags. */
export function GarcyProjectTile({ projects = DEMO_TILES, ariaLabel = "Selected projects", engine = true }: GarcyProjectTileProps) {
  const ref = useRef<HTMLElement>(null);
  useEngine(ref, () => {
    if (engine) bootServicePage();
  });
  return <ServiceProjects ref={ref} projects={projects} labels={{ title: ariaLabel }} />;
}

export default GarcyProjectTile;
