"use client";

import { useRef } from "react";
import { CLIENT_LOGOS, LOGO_SRC } from "./content";
import { DEMO_LOGOS } from "./demo-logos";
import { useEngine } from "./scope";
import { bootServicePage } from "./service-page";
import "./defaults.css";
import "./logos.css";

export interface GarcyClientLogoWallProps {
  /** The first eleven sit on the wall; the rest rotate in one slot at a time through a pixelated vertical swap. */
  logos?: { name: string; src: string }[];
  ariaLabel?: string;
  /** Render on the source's scrolling service surface (rounded dark panel inside a 4px paper bezel). */
  stage?: boolean;
  /** Logo rotation from the source service page engine (`rotateLogos`). */
  engine?: boolean;
}

/** The source's service-page client wall: one evenly spaced row that keeps swapping logos while it is on screen. */
function GarcyClientLogoWallMarkup({ logos = DEMO_LOGOS, ariaLabel = "Selected studio clients", stage = true, engine = true }: GarcyClientLogoWallProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEngine(ref, () => {
    if (!engine) return;
    CLIENT_LOGOS.splice(0, CLIENT_LOGOS.length, ...logos.map((l) => l.name));
    logos.forEach((l) => { LOGO_SRC[l.name] = l.src; });
    bootServicePage();
  });
  const wall = (
    <div className="service-logos" aria-label={ariaLabel}>
      {logos.slice(0, 11).map((logo) => (
        <div className="logo-slot" data-logo={logo.name} key={logo.name}>
          <img src={logo.src} alt={logo.name} loading="lazy" />
        </div>
      ))}
    </div>
  );
  return <div ref={ref} className={stage ? "stage service-surface" : undefined}>{wall}</div>;
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyClientLogoWall(props: GarcyClientLogoWallProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyClientLogoWallMarkup {...props} />
    </div>
  );
}

export default GarcyClientLogoWall;
