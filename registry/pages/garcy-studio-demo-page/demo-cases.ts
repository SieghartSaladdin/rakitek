import type { GarcyCaseHeroProps } from "@registry/sections/garcy-case-hero/component";
import type { GarcyCaseBlock, GarcyCaseBlocksProps, GarcyCaseMedia } from "@registry/sections/garcy-case-blocks/component";
import { DEMO_MEDIA } from "./demo-media";

/** One case page: the opening hero and the scrolling story beneath it. */
export interface GarcyDemoCase {
  hero: GarcyCaseHeroProps;
  story: GarcyCaseBlocksProps;
}

/** Every visible and assistive label of the case scene. */
export interface GarcyCaseLabels {
  region: string;
  back: string;
  returnLabel: string;
  story: string;
  credits: string;
}

export const CASE_LABELS: GarcyCaseLabels = {
  region: "Project details",
  back: "Back",
  returnLabel: "Back to projects",
  story: "Project story",
  credits: "Credits",
};

interface Brief {
  slug: string;
  field: string;
  subtitle: string;
  heading: string;
  /** Logo panel colour, mixed from the style tokens. */
  tone: string;
}

const TONES = [
  "color-mix(in srgb, var(--rk-accent) 30%, var(--rk-bg))",
  "color-mix(in srgb, var(--rk-fg) 22%, var(--rk-bg))",
  "color-mix(in srgb, var(--rk-highlight) 45%, var(--rk-bg))",
];

const BRIEFS: Brief[] = [
  { slug: "harbor", field: "Sport & community", subtitle: "A club identity for the next hundred years", heading: "Rooted in the river.\nBuilt for the next crew.", tone: TONES[0] },
  { slug: "fieldnote", field: "Research software", subtitle: "Making a complex product feel calm", heading: "Less noise.\nMore signal.", tone: TONES[1] },
  { slug: "lumen", field: "Health & wellness", subtitle: "Building a brand from the first mark", heading: "Start simple.\nBuild something lasting.", tone: TONES[2] },
  { slug: "atlas", field: "Architecture", subtitle: "A quiet system for loud ideas", heading: "Structure first.\nCharacter always.", tone: TONES[1] },
  { slug: "moss", field: "Food & drink", subtitle: "Packaging people keep on the shelf", heading: "Made to be picked up.\nAnd put back slowly.", tone: TONES[0] },
  { slug: "civic", field: "Public sector", subtitle: "A name and a voice for open data", heading: "Clear by default.\nBold when it counts.", tone: TONES[2] },
  { slug: "orbit", field: "Fintech", subtitle: "Payments that feel personal", heading: "Trust is designed.\nOne detail at a time.", tone: TONES[1] },
  { slug: "tern", field: "Travel", subtitle: "A website that feels like the trip", heading: "Leave early.\nArrive inspired.", tone: TONES[0] },
  { slug: "quarry", field: "Publishing", subtitle: "An editorial system with room to breathe", heading: "Every page a pause.\nEvery issue a story.", tone: TONES[2] },
];

const photo = (i: number, alt: string, position?: string): GarcyCaseMedia => ({
  kind: "image",
  src: DEMO_MEDIA.caseImages[i % DEMO_MEDIA.caseImages.length],
  alt,
  position,
});

function buildCase(brief: Brief, index: number): GarcyDemoCase {
  const project = DEMO_MEDIA.projects[index];
  const { name } = project;
  const services = (project.services ?? []).join(", ");
  const facts: [string, string][] = [["Client", name], ["Field", brief.field], ["Services", services]];
  const img = (step: number, label: string, position?: string) => photo(index * 2 + step, `${name}: ${label}`, position);
  const blocks: GarcyCaseBlock[] = [
    {
      type: "row",
      variant: "text-left",
      blocks: [
        {
          type: "panel",
          text: `The work began with the mark and the wordmark.\n\nWe wanted ${name} to feel confident and warm without turning loud. The mark had to hold up on a small label as well as on a building, a screen or a shirt.\n\nThe result is deliberately simple, leaving room for everything around it.`,
          heading: brief.heading.toUpperCase(),
        },
        { type: "wide", media: img(1, "colour and visual language") },
      ],
    },
    { type: "wide", media: img(2, "mark and wordmark") },
    {
      type: "paragraph",
      text: `Colour became one of the main tools for recognition.\n\nWe built a palette that gives ${name} its own atmosphere while staying flexible across formats and campaigns.\n\nWith clean typography and a restrained layout system, the identity reads clearly at every size, from a label to a billboard.`,
    },
    { type: "wide", media: img(3, "the system in use") },
    {
      type: "row",
      variant: "text-left",
      blocks: [
        {
          type: "panel",
          text: `This is where the brand meets people.\n\nEvery touchpoint shares the same logic: one grid, one voice, one set of rules that a small team can run without us.\n\nSimple to use, hard to forget.`,
        },
        { type: "wide", media: img(4, "result") },
      ],
    },
    {
      type: "paragraph",
      text: `The identity works far beyond its first launch.\n\nWe delivered a set of assets and rules for digital, print, photography and everyday use, so every new piece starts from the same place.`,
    },
    { type: "row", variant: "portraits", blocks: [{ type: "wide", media: img(5, "brand assets") }, { type: "wide", media: img(6, "details") }] },
  ];
  return {
    hero: {
      coverSrc: DEMO_MEDIA.caseImages[index * 2 % DEMO_MEDIA.caseImages.length],
      coverAlt: `${name}: ${brief.subtitle}`,
      intro: `${name} came to us with a clear ambition and no visual language to carry it.\n\nWe shaped the brand from the first sketch: mark, colour, type and the wider system around it.\n\nThe goal was an identity distinctive enough to remember and simple enough to grow.`,
      facts,
      title: name,
      subtitle: brief.subtitle,
      logoText: name,
      logoBackground: brief.tone,
    },
    story: {
      blocks,
      closing: `${name} did not just get a new logo.\n\nIt got a complete visual foundation that can grow with it.\n\nOne brand language, built from scratch.`,
      facts,
      credits: [["Art direction", "Mira Lang"], ["Design", "Theo Marin"], ["Photography", "Studio team"]],
    },
  };
}

/** Neutral case pages keyed by slug; a project opens `#case/<slug>`. */
export const DEMO_CASES: Record<string, GarcyDemoCase> = Object.fromEntries(BRIEFS.map((brief, i) => [brief.slug, buildCase(brief, i)]));
