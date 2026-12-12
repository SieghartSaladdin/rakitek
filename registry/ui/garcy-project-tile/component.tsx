"use client";

import { Fragment, useRef } from "react";
import { useEngine } from "./scope";
import { bootServicePage } from "./service-page";
import "./defaults.css";
import "./projects.css";

export interface GarcyProjectTileItem {
  name: string;
  services: string[];
  imageSrc: string;
  imageAlt?: string;
  href: string;
}

export interface GarcyProjectTileProps {
  /** Up to three share a row on wide screens (458:498 tiles), more scroll sideways. */
  projects?: GarcyProjectTileItem[];
  ariaLabel?: string;
  /** Pixel-resolve on scroll, cursor-inertia nudge and drag-to-scroll from the source service page engine. */
  engine?: boolean;
}

const u = (id: string) => `https://images.unsplash.com/${id}?w=900&q=75&auto=format&fit=crop`;
const PROJECTS: GarcyProjectTileItem[] = [
  { name: "Harbor Boat Club", services: ["Branding", "Website design", "Strategy"], imageSrc: u("photo-1586023492125-27b2c045efd7"), href: "#case/harbor" },
  { name: "Fieldnote", services: ["Product design", "User experience"], imageSrc: u("photo-1497366216548-37526070297c"), href: "#case/fieldnote" },
  { name: "Lumen Clinic", services: ["Branding", "Packaging"], imageSrc: u("photo-1524758631624-e2822e304c36"), href: "#case/lumen" },
];

/** The source's portfolio tile rail: full-bleed 458:498 tiles with a darkening gradient, name and stacked service tags. */
function GarcyProjectTileMarkup({ projects = PROJECTS, ariaLabel = "Selected projects", engine = true }: GarcyProjectTileProps) {
  const ref = useRef<HTMLElement>(null);
  useEngine(ref, () => {
    if (engine) bootServicePage();
  });
  return (
    <section ref={ref} className="service-projects" aria-label={ariaLabel}>
      {projects.map((project) => (
        <a className="service-project service-reveal" href={project.href} key={project.href}>
          <img src={project.imageSrc} alt={project.imageAlt ?? project.name} width={821} height={1100} sizes="(max-width: 700px) 100vw, 50vw" loading="lazy" decoding="async" />
          <div>
            <h2>{project.name}</h2>
            <p>
              {project.services.map((line, i) => (
                <Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </Fragment>
              ))}
            </p>
          </div>
        </a>
      ))}
    </section>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyProjectTile(props: GarcyProjectTileProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyProjectTileMarkup {...props} />
    </div>
  );
}

export default GarcyProjectTile;
