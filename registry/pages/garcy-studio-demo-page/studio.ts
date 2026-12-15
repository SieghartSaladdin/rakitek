import type { GarcyTestimonial } from "@registry/sections/garcy-approach-story/component";
import type { GarcyTeamMember } from "@registry/sections/garcy-studio-finale/component";
import { ICONS } from "./assets";
import { configureMenu, DEMO_MENU, type GarcyMenuData } from "./configure";
import {
  CLIENT_LOGOS, ENTRY_LOGO, ENTRY_PRELOAD, GALLERY_IMAGES, LOGO_SRC, MESSAGES, PORTRAIT_SRCS, PROJECTS, REEL, SECTION_PAGES, SITE, SOUND,
  STUDIO_PHOTO_ALT, TRACKS, VIDEO_FULL, VIDEO_PORTRAIT, type GalleryImage,
} from "./content";
import { DEMO_CASES } from "./demo-cases";
import { DEMO_GALLERY } from "./demo-gallery";
import { DEMO_MESSAGES, DEMO_PORTRAITS, DEMO_REEL_POSTER } from "./demo-messages";
import { DEMO_LOGOS, DEMO_PARAGRAPHS, DEMO_TESTIMONIALS } from "./demo-story";
import type { CaseStudy } from "./types";

/** Everything the demo page shows, in the source's data shapes. */
export interface GarcyStudioData {
  site: { title: string; name: string; since: string; email: string; address: string[]; copyright: string; logo: { src: string; label: string } };
  entry: { imageSrc: string; introLines: string[]; logo: { src: string; label: string; lottieSrc?: string }; preload: string[] };
  messages: { title: string; items: { sender: string; text: string }[]; portraits: string[]; posterSrc: string; videoSrc?: string; soundSrc?: string };
  moments: GalleryImage[];
  /** Dome cards and case pages (`#case/<slug>`). */
  projects: CaseStudy[];
  story: { paragraphs: string[]; logos: { name: string; src: string }[]; testimonials: GarcyTestimonial[] };
  finale: { copy: string[]; titleLines: [string, string, string]; mark: { src: string; alt: string }; team: GarcyTeamMember[]; studioPhotoAlt: string };
  tracks: { music: { src?: string; title: string }; podcast: { src?: string; title: string } };
  menu: GarcyMenuData;
}

const u = (id: string) => `https://images.unsplash.com/${id}?w=600&q=75&auto=format&fit=crop`;

export const GARCY_STUDIO_DEMO_DATA: GarcyStudioData = {
  site: {
    title: "varsa.studio",
    name: "varsa.studio",
    since: "Joy through design since 2008",
    email: "hello@varsa.studio",
    address: ["Harbour Street 12", "10115 Berlin", "VAT: DE000000000"],
    copyright: "© 2026 varsa.studio",
    logo: { src: ICONS.logo, label: "varsa.studio" },
  },
  entry: {
    imageSrc: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=75&auto=format&fit=crop",
    introLines: ["A brand that feels like you.", "Something people stop for, mid-scroll and mid-street.", "That is what you are after."],
    logo: { src: ICONS.wordmark, label: "varsa.studio" },
    preload: [],
  },
  messages: { title: "Brands people text each other about.", items: DEMO_MESSAGES, portraits: DEMO_PORTRAITS, posterSrc: DEMO_REEL_POSTER },
  moments: DEMO_GALLERY,
  projects: DEMO_CASES,
  story: { paragraphs: DEMO_PARAGRAPHS, logos: DEMO_LOGOS, testimonials: DEMO_TESTIMONIALS },
  finale: {
    copy: [
      "You have seen what bold looks like. You know the difference between a brand that fits and one that defines. We build for people who refuse to be forgettable, who want something they are proud of before it even launches and that stays above the average.",
      "If that’s you, let’s make it.",
    ],
    titleLines: ["The safest thing", "you can do now", "is be *unmistakable.*"],
    mark: { src: ICONS.mark, alt: "Joy through design" },
    team: [
      { image: u("photo-1494790108377-be9c29b29330"), alt: "Mira Lang", role: "Studio Manager", name: "Mira Lang" },
      { image: u("photo-1497366216548-37526070297c"), alt: "Inside the studio" },
      { image: u("photo-1507003211169-0a1dd7228f2d"), alt: "Jonas Berg", role: "Managing Director", name: "Jonas Berg", profileHref: "#studio" },
      { image: u("photo-1500648767791-00dcc994a43e"), alt: "Theo Marin", role: "Lead Designer", name: "Theo Marin" },
      { image: u("photo-1524758631624-e2822e304c36"), alt: "Studio terrace" },
    ],
    studioPhotoAlt: "Life at the studio",
  },
  tracks: { music: { title: "the studio soundtrack" }, podcast: { title: "the studio podcast" } },
  menu: { ...DEMO_MENU, index: DEMO_CASES.map((p) => ({ title: p.name, type: "Project", href: `#case/${p.slug}`, description: p.services.join(", ") })) },
};

/** Fill the data module the copied engine reads, before `app.ts` is imported. */
export function configureStudio(data: GarcyStudioData) {
  SITE.title = data.site.title;
  const hashes = { opening: "#messages", moment: "#moments", approach: "#approach", clients: "#clients", testimonials: "#testimonials", projects: "#work", studio: "#studio" };
  for (const [route, path] of Object.entries(hashes)) SECTION_PAGES[route as keyof typeof hashes] = { title: data.site.title, description: "", path };
  ENTRY_PRELOAD.splice(0, ENTRY_PRELOAD.length, ...[...data.entry.preload, data.messages.portraits[0], data.site.logo.src, data.entry.logo.src, data.entry.logo.src, data.entry.logo.src].slice(0, 5));
  Object.assign(ENTRY_LOGO, { src: data.entry.logo.src, alt: data.entry.logo.label, lottie: data.entry.logo.lottieSrc ?? "data:," });
  REEL.still = data.entry.imageSrc;
  SOUND.src = data.messages.soundSrc ?? "data:,";
  MESSAGES.splice(0, MESSAGES.length, ...data.messages.items);
  PORTRAIT_SRCS.splice(0, PORTRAIT_SRCS.length, ...data.messages.portraits);
  GALLERY_IMAGES.splice(0, GALLERY_IMAGES.length, ...data.moments);
  STUDIO_PHOTO_ALT.text = data.finale.studioPhotoAlt;
  CLIENT_LOGOS.splice(0, CLIENT_LOGOS.length, ...data.story.logos.map((l) => l.name));
  data.story.logos.forEach((l) => { LOGO_SRC[l.name] = l.src; });
  data.story.testimonials.forEach((t) => {
    if (t.kind === "video" && t.full) VIDEO_FULL[t.id] = t.full;
    if (t.kind === "video" && t.loop) VIDEO_PORTRAIT[t.id] = { poster: t.poster, loop: t.loop };
  });
  PROJECTS.splice(0, PROJECTS.length, ...data.projects);
  Object.assign(TRACKS, { music: data.tracks.music.title, podcast: data.tracks.podcast.title });
  configureMenu(data.menu);
}
