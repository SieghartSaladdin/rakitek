"use client";

import { useRef } from "react";
import { GarcyStageShell } from "@registry/templates/garcy-stage-shell/component";
import { GarcyIntroLoader } from "@registry/sections/garcy-intro-loader/component";
import { GarcyTornadoGallery } from "@registry/sections/garcy-tornado-gallery/component";
import { GarcyApproachStory } from "@registry/sections/garcy-approach-story/component";
import { GarcyProjectDome } from "@registry/sections/garcy-project-dome/component";
import { GarcyStudioFinale } from "@registry/sections/garcy-studio-finale/component";
import { GarcyNotificationStack } from "@registry/sections/garcy-notification-stack/component";
import { GarcySiteChrome } from "@registry/sections/garcy-site-chrome/component";
// Case sections last: their stylesheet restyles `.case-return` after the shared back-pill rule the story also carries.
import { GarcyCaseHero } from "@registry/sections/garcy-case-hero/component";
import { GarcyCaseBlocks } from "@registry/sections/garcy-case-blocks/component";
import { useEngine } from "./scope";
import { configureStudio, GARCY_STUDIO_DEMO_DATA, type GarcyStudioData } from "./studio";
import "./defaults.css";
// The search and contact windows are built by the copied menu engine, so their stylesheet comes with the page.
import "./menu.css";

export type { GarcyStudioData };

export interface GarcyStudioDemoPageProps {
  data?: GarcyStudioData;
  regionLabel?: string;
  backLabel?: string;
  returnLabel?: string;
  creditsLabel?: string;
}

/**
 * The source's single-stage site (Experience.tsx): every scene's markup comes from its registry section, and the
 * copied orchestrator (`app.ts`) drives them like the source. Deep links: #messages, #moments, #work, #approach,
 * #clients, #testimonials, #studio, #case/<slug>; `?open=search` or `?open=contact` opens a window on the studio scene.
 */
export function GarcyStudioDemoPage({ data = GARCY_STUDIO_DEMO_DATA, regionLabel = "Project details", backLabel = "Back", returnLabel = "Back to projects", creditsLabel = "Credits" }: GarcyStudioDemoPageProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEngine(ref, () => {
    configureStudio(data);
    import("./app").then(({ bootExperience }) => bootExperience());
  });
  const { site } = data;
  return (
    <div ref={ref} data-garcy="" style={{ display: "contents" }}>
      <GarcyStageShell
        phase="loading"
        ariaLabel={site.name}
        engine={false}
        chrome={
          <GarcySiteChrome
            logo={{ ...site.logo, href: "#", label: `${site.name}, replay intro` }}
            music={data.tracks.music}
            podcast={data.tracks.podcast}
            sinceLabel={site.since}
            stage={false}
            engine={false}
          />
        }
      >
        <GarcyIntroLoader imageSrc={data.entry.imageSrc} introLines={data.entry.introLines} sinceLabel={site.since} logo={data.entry.logo} ariaLabel={`Welcome to ${site.name}`} stage={false} engine={false} />
        <GarcyTornadoGallery stage={false} engine={false} />
        <section className="case-studies" aria-label={regionLabel} tabIndex={-1} hidden inert>
          <a className="case-back" href="#work">
            ← <span>{backLabel}</span>
          </a>
          {data.projects.map((project) => (
            <article className="case-page" data-case={project.slug} hidden key={project.slug}>
              <GarcyCaseHero project={project} bare />
              <GarcyCaseBlocks project={project} bare returnLabel={returnLabel} backHref="#work" creditsLabel={creditsLabel} />
            </article>
          ))}
        </section>
        <GarcyApproachStory paragraphs={data.story.paragraphs} logos={data.story.logos} testimonials={data.story.testimonials} stage={false} engine={false} />
        <GarcyProjectDome
          projects={data.projects.map((p) => ({ id: p.id, name: p.name, services: p.services, imageSrc: p.cardImage, href: `#case/${p.slug}` }))}
          stage={false}
          engine={false}
        />
        <GarcyStudioFinale
          copy={data.finale.copy}
          titleLines={data.finale.titleLines}
          mark={data.finale.mark}
          name={site.name}
          address={site.address}
          copyright={site.copyright}
          email={site.email}
          team={data.finale.team}
          gallery={data.moments}
          studioPhotoAlt={data.finale.studioPhotoAlt}
          stage={false}
          engine={false}
        />
        <GarcyNotificationStack title={data.messages.title} posterSrc={data.messages.posterSrc} videoSrc={data.messages.videoSrc} stage={false} engine={false} />
      </GarcyStageShell>
    </div>
  );
}

export default GarcyStudioDemoPage;
