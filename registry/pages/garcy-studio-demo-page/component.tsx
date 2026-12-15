"use client";

import { useRef } from "react";
// The copied Experience first: its scenes load their stylesheets before the case stylesheet, in the source's order.
import { Experience } from "./Experience";
import { CaseLabels } from "@registry/sections/garcy-case-blocks/component";
import { ICONS } from "./assets";
import { Studio } from "./scenes";
import { useEngine } from "./scope";
import { configureStudio, GARCY_STUDIO_DEMO_DATA, type GarcyStudioData } from "./studio";
import "./defaults.css";
// The search and contact windows are built by the copied menu engine, so their stylesheet comes with the page.
import "./menu.css";
// The stage frame and its cursor spotlight (the stage-shell template's stylesheet, copied from the same source lines).
import "./stage.css";

export type { GarcyStudioData };

export interface GarcyStudioDemoPageProps {
  data?: GarcyStudioData;
  regionLabel?: string;
  backLabel?: string;
  returnLabel?: string;
  creditsLabel?: string;
}

/**
 * The source's single-stage site: its Experience.tsx copied, every scene rendering a registry section's copied markup,
 * and the copied orchestrator (`app.ts`) driving them like the source. Deep links: #messages, #moments, #work, #approach,
 * #clients, #testimonials, #studio, #case/<slug>; `?open=search` or `?open=contact` opens a window on the studio scene.
 */
export function GarcyStudioDemoPage({ data = GARCY_STUDIO_DEMO_DATA, regionLabel = "Project details", backLabel = "Back", returnLabel = "Back to projects", creditsLabel = "Credits" }: GarcyStudioDemoPageProps) {
  const ref = useRef<HTMLElement>(null);
  // The stage, the player dialog and the windows the menu engine appends are siblings, like the source's body.
  useEngine(ref, () => {
    configureStudio(data);
    import("./app").then(({ bootExperience }) => bootExperience());
  }, "parent");
  return (
    <Studio.Provider value={{ ...data, labels: { region: regionLabel, back: backLabel } }}>
      <CaseLabels.Provider value={{ returnHref: "#work", returnIcon: ICONS.caseBack, returnLabel, credits: creditsLabel }}>
        <Experience ref={ref} />
      </CaseLabels.Provider>
    </Studio.Provider>
  );
}

export default GarcyStudioDemoPage;
