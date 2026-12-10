import type { GarcyAudioTrack } from "@registry/sections/garcy-site-chrome/component";
import type { GarcyStackMessage } from "@registry/sections/garcy-notification-stack/component";
import type { GarcyTornadoImage } from "@registry/sections/garcy-tornado-gallery/component";
import type { GarcyDomeProject } from "@registry/sections/garcy-project-dome/component";
import type { GarcyLogo } from "@registry/sections/garcy-client-logo-wall/component";
import type { GarcyRailItem } from "@registry/sections/garcy-testimonial-rail/component";
import type { GarcyTeamMember } from "@registry/sections/garcy-studio-finale/component";
import type { GarcyPaletteItem } from "@registry/ui/garcy-command-palette/component";
import type { GarcyContactService } from "@registry/ui/garcy-contact-window/component";
import { CASE_LABELS, DEMO_CASES, type GarcyCaseLabels, type GarcyDemoCase } from "./demo-cases";
import { DEMO_MEDIA } from "./demo-media";

export interface GarcyStudioDemoData {
  brand: { name: string; wordmark: string; since: string; email: string };
  intro: { imageSrc: string; lines: string[]; lottieSrc?: string };
  tracks: GarcyAudioTrack[];
  messages: { title: string; items: GarcyStackMessage[]; videoSrc?: string; posterSrc?: string };
  moments: { images: GarcyTornadoImage[] };
  /** Each project's href is `#case/<slug>`; its case page lives under that slug. */
  projects: GarcyDomeProject[];
  cases: Record<string, GarcyDemoCase>;
  caseLabels: GarcyCaseLabels;
  story: { paragraphs: string[]; logos: GarcyLogo[]; testimonials: GarcyRailItem[] };
  finale: { copy: string[]; titleLines: string[]; address: string[]; copyright: string; team: GarcyTeamMember[] };
  palette: { pages: GarcyPaletteItem[]; index: GarcyPaletteItem[] };
  services: GarcyContactService[];
}

const NAMES = ["NORTHWIND", "Lumen", "ATLAS", "orbit", "Quarry", "CIVIC LAB", "MOSS CO", "TERN", "Fieldnote", "HARBOR", "kite", "Solace", "PIER"];
const logo = (name: string, i: number): GarcyLogo => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${name.length * 15 + 8}' height='32'><text x='4' y='23' textLength='${name.length * 15}' lengthAdjust='spacingAndGlyphs' fill='white' fill-opacity='.85' font-family='Arial, sans-serif' font-size='20' font-weight='${i % 2 ? 700 : 400}'>${name}</text></svg>`;
  return { src: `data:image/svg+xml,${encodeURIComponent(svg)}`, alt: name };
};

export const GARCY_STUDIO_DEMO_DATA: GarcyStudioDemoData = {
  brand: { name: "northwind.studio", wordmark: "northwind*studio", since: "Joy through design since 2008", email: "hello@northwind.studio" },
  intro: { imageSrc: DEMO_MEDIA.intro, lines: ["A brand that feels like you.", "Something people stop for, mid-scroll and mid-street.", "That is what you are after."] },
  tracks: [],
  messages: {
    title: "Brands people text each other about.",
    posterSrc: DEMO_MEDIA.reelPoster,
    items: [
      { sender: "A familiar stranger", text: "Hey, who made your brand?", avatarSrc: DEMO_MEDIA.faces[0] },
      { sender: "The one who left you on read", text: "Your site is great. Which studio is that?", avatarSrc: DEMO_MEDIA.faces[1] },
      { sender: "Your old boss", text: "A friend recommended your site to me.", avatarSrc: DEMO_MEDIA.faces[2] },
      { sender: "The one who said no", text: "A friend just sent me your site.", avatarSrc: DEMO_MEDIA.faces[3] },
    ],
  },
  moments: { images: DEMO_MEDIA.gallery.map((src) => ({ src, alt: "" })) },
  projects: DEMO_MEDIA.projects,
  cases: DEMO_CASES,
  caseLabels: CASE_LABELS,
  story: {
    paragraphs: [
      "You already know the *difference.*\nBetween a brand that fits and one that defines.",
      "People now meet your brand long before they meet you. Someone asks who to trust, who to hire, who is worth it. You want to be on that list. But the first click is only the beginning. If the brand does not deliver, you are out.",
      "The brands that win get mentioned, clicked, chosen, because when someone lands they find exactly what was promised. And then some.",
      "That is what you are after. Something that stops people mid-scroll, mid-street, mid-conversation. A brand that feels like you on your best day, no apologies. Something people bring up later.",
      "You cannot play it safe now.\nThe average is already covered.",
    ],
    logos: NAMES.map(logo),
    testimonials: DEMO_MEDIA.testimonials,
  },
  finale: {
    copy: [
      "You have seen what bold looks like. You know the difference between a brand that fits and one that defines. We build for people who refuse to be forgettable, who want something they are proud of before it even launches and that stays above the average.",
      "If that’s you, let’s make it.",
    ],
    titleLines: ["The safest thing", "you can do now", "is be *unmistakable.*"],
    address: ["Harbour Street 12", "10115 Berlin", "VAT: DE000000000"],
    copyright: "© 2026 northwind.studio",
    team: DEMO_MEDIA.team,
  },
  palette: {
    pages: [
      { title: "Intro", type: "Page", href: "#messages" },
      { title: "Moments", type: "Page", href: "#moments" },
      { title: "Our work", type: "Page", href: "#work" },
      { title: "The difference", type: "Page", href: "#approach" },
      { title: "The studio", type: "Page", href: "#studio" },
      { title: "Let’s talk", type: "Window", href: "#contact" },
    ],
    index: DEMO_MEDIA.projects.map((p) => ({ title: p.name, type: "Project", href: p.href, description: p.services?.join(", ") })),
  },
  services: [
    { title: "Brand identity & packaging", budgets: ["10k–15k", "15k–25k", "25k–40k"] },
    { title: "Website design", budgets: ["8k–12k", "12k–20k", "20k–35k"] },
    { title: "App & SaaS product design", budgets: ["15k–25k", "25k–40k", "40k–70k"] },
    { title: "Brand & digital product", budgets: ["25k–40k", "40k–60k", "60k–100k"] },
  ],
};
