"use client";

import { createContext, useContext } from "react";
import { GarcyApproachStory, VideoDialog as SourceVideoDialog } from "@registry/sections/garcy-approach-story/component";
import { GarcyIntroLoader } from "@registry/sections/garcy-intro-loader/component";
import { GarcyNotificationStack } from "@registry/sections/garcy-notification-stack/component";
import { GarcyProjectDome } from "@registry/sections/garcy-project-dome/component";
import { AudioControls as SourceAudioControls, SiteHeader as SourceSiteHeader } from "@registry/sections/garcy-site-chrome/component";
import { GarcyStudioFinale } from "@registry/sections/garcy-studio-finale/component";
import { GarcyTornadoGallery } from "@registry/sections/garcy-tornado-gallery/component";
import { ICONS } from "./assets";
import { GARCY_STUDIO_DEMO_DATA, type GarcyStudioData } from "./studio";

// The scene components the copied Experience.tsx renders, bound to the page data. Each one renders a section's copied
// source markup (engine off: the page's copied app.ts drives every scene, like the source).

type StudioContext = GarcyStudioData & { labels: { region: string; back: string } };
export const Studio = createContext<StudioContext>({ ...GARCY_STUDIO_DEMO_DATA, labels: { region: "Project details", back: "Back" } });
export const useStudio = () => useContext(Studio);
export const useSite = () => useContext(Studio).site;

export function EntryScene() {
  const { entry, site } = useStudio();
  return <GarcyIntroLoader imageSrc={entry.imageSrc} introLines={entry.introLines} sinceLabel={site.since} logo={entry.logo} ariaLabel={`Welcome to ${site.name}`} stage={false} engine={false} />;
}

export function MomentScene() {
  return <GarcyTornadoGallery stage={false} engine={false} />;
}

export function StoryScene() {
  const { story } = useStudio();
  return <GarcyApproachStory paragraphs={story.paragraphs} logos={story.logos} testimonials={story.testimonials} dialog={false} stage={false} engine={false} />;
}

export function ProjectsDome() {
  const { projects } = useStudio();
  const cards = projects.map((p) => ({ id: p.id, name: p.name, services: p.services, cardImage: p.cardImage, href: `#case/${p.slug}` }));
  return <GarcyProjectDome projects={cards} stage={false} engine={false} />;
}

export function FinalScene() {
  const { finale, site, moments } = useStudio();
  return (
    <GarcyStudioFinale
      copy={finale.copy}
      titleLines={finale.titleLines}
      mark={finale.mark}
      name={site.name}
      address={site.address}
      copyright={site.copyright}
      email={site.email}
      team={finale.team}
      gallery={moments}
      studioPhotoAlt={finale.studioPhotoAlt}
      stage={false}
      engine={false}
    />
  );
}

export function OpeningScene() {
  const { messages } = useStudio();
  return <GarcyNotificationStack title={messages.title} posterSrc={messages.posterSrc} videoSrc={messages.videoSrc} stage={false} engine={false} />;
}

export function SiteHeader({ experience }: { experience?: boolean }) {
  const { site } = useStudio();
  const labels = { logo: `${site.name}, replay intro`, logoHref: "#", menu: "Studio navigation", search: "Open studio search", contact: "Contact the studio" };
  return <SourceSiteHeader experience={experience} labels={labels} media={{ logo: site.logo.src, profile: ICONS.profile, command: ICONS.command, contact: ICONS.contact }} />;
}

export function AudioControls() {
  const { tracks } = useStudio();
  const labels = { group: "Audio controls", music: `Play ${tracks.music.title}`, podcast: `Play ${tracks.podcast.title}`, podcastTitle: tracks.podcast.title, motion: "Pause motion" };
  return <SourceAudioControls labels={labels} media={{ ...ICONS, music: tracks.music.src, podcast: tracks.podcast.src }} />;
}

export function VideoDialog() {
  return <SourceVideoDialog labels={{ dialog: "Client testimonial video", close: "Close", closeAria: "Close video", player: "Client testimonial" }} />;
}
