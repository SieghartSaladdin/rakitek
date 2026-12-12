"use client";

import { useRef } from "react";
import { CLIENT_LOGOS, LOGO_SRC } from "./content";
import { DEMO_LOGOS } from "./demo-logos";
import { useEngine } from "./scope";
import { bootServicePage } from "./service-page";
import "./defaults.css";
import "./intro.css";

export interface GarcyServiceIntroProps {
  id?: string;
  eyebrow?: string;
  /** Lead column; blank lines become paragraph gaps. */
  intro?: string;
  /** Centred headline around the italic word. */
  headline?: { before: string; insert: string; after: string };
  /** Client wall under the opener (the first eleven show, the rest rotate in). */
  logos?: { name: string; src: string }[];
  showLogos?: boolean;
  logosLabel?: string;
  /** Render on the source's scrolling service surface (rounded dark panel inside a 4px paper bezel). */
  stage?: boolean;
  /** Pixel reveal on scroll and logo rotation from the source service page engine. */
  engine?: boolean;
}

/** The source's service landing opener: eyebrow and muted lead column, centred uppercase headline, client wall. */
function GarcyServiceIntroMarkup({
  id,
  eyebrow = "Brand identity & packaging design · Berlin / Worldwide",
  intro = "Your brand should be recognisable before anyone reads its name.\n\nWe help new businesses find their visual voice and established brands move forward without losing what makes them valuable. From the first mark to the packaging, website and everyday communication, we build a system that belongs to you.\n\nWe are an independent design studio working across brand strategy, visual identity and packaging. Our starting point is your business, your audience and the difference you need people to notice.",
  headline = { before: "Branding for those who", insert: "don’t", after: "want to play it safe." },
  logos = DEMO_LOGOS,
  showLogos = true,
  logosLabel = "Selected studio clients",
  stage = true,
  engine = true,
}: GarcyServiceIntroProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEngine(ref, () => {
    if (!engine) return;
    CLIENT_LOGOS.splice(0, CLIENT_LOGOS.length, ...logos.map((l) => l.name));
    logos.forEach((l) => { LOGO_SRC[l.name] = l.src; });
    bootServicePage();
  });
  return (
    <div ref={ref} id={id} className={stage ? "stage service-surface" : undefined}>
      <section className="service-intro">
        <div className="service-lead service-reveal">
          <p className="service-eyebrow">{eyebrow}</p>
          <p>{intro}</p>
        </div>
        <h1 className="service-reveal">
          {headline.before} <em>{headline.insert}</em> {headline.after}
        </h1>
      </section>
      {showLogos && (
        <div className="service-logos" aria-label={logosLabel}>
          {logos.slice(0, 11).map((logo) => (
            <div className="logo-slot" data-logo={logo.name} key={logo.name}>
              <img src={logo.src} alt={logo.name} loading="lazy" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyServiceIntro(props: GarcyServiceIntroProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyServiceIntroMarkup {...props} />
    </div>
  );
}

export default GarcyServiceIntro;
