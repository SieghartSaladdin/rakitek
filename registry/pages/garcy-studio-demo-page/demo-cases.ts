import type { CaseBlock, CaseStudy } from "./types";

const u = (id: string, w: number) => `https://images.unsplash.com/${id}?w=${w}&q=75&auto=format&fit=crop`;
const GALLERY = [
  "photo-1586023492125-27b2c045efd7", "photo-1497366216548-37526070297c", "photo-1524758631624-e2822e304c36", "photo-1517245386807-bb43f82c33c4",
  "photo-1493663284031-b7e3aefcae8e", "photo-1505693416388-ac5ce068fe85", "photo-1556761175-5973dc0f32e7", "photo-1522071820081-009f0129c71c",
  "photo-1600880292203-757bb62b4baf", "photo-1531403009284-440f080d1e12", "photo-1542744173-8e7e53415bb0", "photo-1553877522-43269d4ea984",
  "photo-1519389950473-47ba0277781c", "photo-1504384308090-c894fdcc538d", "photo-1529156069898-49953e39b3ac", "photo-1515378791036-0648a3ef77b2",
  "photo-1556761175-b413da4baf72", "photo-1552664730-d307ca884978", "photo-1600585154340-be6161a56a0c", "photo-1499951360447-b19be8fe80f5",
];
const TONES = [
  "color-mix(in srgb, var(--rk-accent) 30%, var(--rk-bg))",
  "color-mix(in srgb, var(--rk-fg) 22%, var(--rk-bg))",
  "color-mix(in srgb, var(--rk-highlight) 45%, var(--rk-bg))",
];

const BRIEFS = [
  { slug: "harbor", name: "Harbor Rowing Club", services: ["Brand identity", "Logo design", "Packaging design", "Visual system"], field: "Rowing", subtitle: "Building a brand from the first mark", heading: "Start on the river.\nBuild a crew that lasts.", tone: "rgb(7, 64, 33)" },
  { slug: "fieldnote", name: "Fieldnote", services: ["Product design", "User experience"], field: "Research software", subtitle: "Making a complex product feel calm", heading: "Less noise.\nMore signal.", tone: TONES[1] },
  { slug: "lumen", name: "Lumen Clinic", services: ["Branding", "Packaging"], field: "Health & wellness", subtitle: "Building a brand from the first mark", heading: "Start simple.\nBuild something lasting.", tone: TONES[2] },
  { slug: "atlas", name: "Atlas Architects", services: ["Visual identity", "Brand guidelines"], field: "Architecture", subtitle: "A quiet system for loud ideas", heading: "Structure first.\nCharacter always.", tone: TONES[1] },
  { slug: "moss", name: "Moss & Co", services: ["Branding", "Packaging", "Strategy"], field: "Food & drink", subtitle: "Packaging people keep on the shelf", heading: "Made to be picked up.\nAnd put back slowly.", tone: TONES[0] },
  { slug: "civic", name: "Civic Lab", services: ["Naming", "Brand identity"], field: "Public sector", subtitle: "A name and a voice for open data", heading: "Clear by default.\nBold when it counts.", tone: TONES[2] },
  { slug: "orbit", name: "Orbit Pay", services: ["Product design", "Brand digital"], field: "Fintech", subtitle: "Payments that feel personal", heading: "Trust is designed.\nOne detail at a time.", tone: TONES[1] },
  { slug: "tern", name: "Tern Travel", services: ["Website design", "Art direction"], field: "Travel", subtitle: "A website that feels like the trip", heading: "Leave early.\nArrive inspired.", tone: TONES[0] },
  { slug: "quarry", name: "Quarry", services: ["Art direction", "Editorial design"], field: "Publishing", subtitle: "An editorial system with room to breathe", heading: "Every page a pause.\nEvery issue a story.", tone: TONES[2] },
];

const WORDS = "The studio shaped a calm identity with clear type, honest colour and a flexible grid that grows with the team. Every touchpoint shares one voice, so new pieces start from the same place and stay recognisable without help. We tested the system on labels, screens and signs before launch.".split(" ");
/** Neutral filler with the same paragraph lengths as the source case copy, so the blocks wrap the same way. */
function sized(lengths: number[]) {
  let w = 0;
  return lengths.map((n) => {
    let s = "";
    while (n && s.length < n) s += (s ? " " : "") + WORDS[w++ % WORDS.length];
    return s.length > n && s.lastIndexOf(" ") > 0 ? s.slice(0, s.lastIndexOf(" ")) + "." : s;
  }).join("\n");
}
const FIRST = {
  intro: sized([55, 0, 144, 0, 146]),
  panel: sized([46, 0, 238, 0, 93]),
  paragraph: sized([67, 0, 162, 0, 138, 0, 100]),
  panel2: sized([51, 0, 140, 0, 100, 0, 73]),
  paragraph2: sized([59, 0, 137, 0, 133, 0, 45]),
  closing: sized([52, 0, 36, 0, 143, 0, 39, 0, 40]),
};

/** Neutral case studies in the source's data shape (Unsplash photos, invented studios). */
export const DEMO_CASES: CaseStudy[] = BRIEFS.map((b, index) => {
  const photo = (step: number, label: string, w = 1600) => ({ kind: "image" as const, src: u(GALLERY[(index * 2 + step) % GALLERY.length], w), alt: `${b.name}: ${label}`, width: 1920, height: 1086 });
  const facts: [string, string][] = [["Client", b.name], ["Field", b.field], ["Services", b.services.join(", ")]];
  const blocks: CaseBlock[] = [
    { type: "row", variant: "text-left", blocks: [
      { type: "panel", text: index === 0 ? FIRST.panel : `The work began with the mark and the wordmark.\n\nWe wanted ${b.name} to feel confident and warm without turning loud. The mark had to hold up on a small label as well as on a building, a screen or a shirt.\n\nThe result is deliberately simple, leaving room for everything around it.`, heading: b.heading.toUpperCase() },
      { type: "wide", media: photo(1, "colour and visual language") },
    ] },
    { type: "wide", media: photo(2, "mark and wordmark") },
    { type: "paragraph", text: index === 0 ? FIRST.paragraph : `Colour became one of the main tools for recognition.\n\nWe built a palette that gives ${b.name} its own atmosphere while staying flexible across formats and campaigns.\n\nWith clean typography and a restrained layout system, the identity reads clearly at every size, from a label to a billboard.` },
    { type: "wide", media: photo(3, "the system in use") },
    { type: "row", variant: "text-left", blocks: [
      { type: "panel", text: index === 0 ? FIRST.panel2 : "This is where the brand meets people.\n\nEvery touchpoint shares the same logic: one grid, one voice, one set of rules that a small team can run without us.\n\nSimple to use, hard to forget." },
      { type: "wide", media: photo(4, "result") },
    ] },
    { type: "paragraph", text: index === 0 ? FIRST.paragraph2 : "The identity works far beyond its first launch.\n\nWe delivered a set of assets and rules for digital, print, photography and everyday use, so every new piece starts from the same place." },
    { type: "row", variant: "portraits", blocks: [{ type: "wide", media: photo(5, "brand assets") }, { type: "wide", media: photo(6, "details") }] },
  ];
  return {
    slug: b.slug,
    id: b.slug,
    name: b.name,
    services: b.services,
    cardImage: u(GALLERY[index], 900),
    meta: { title: `${b.name}: ${b.subtitle}`, description: b.subtitle, image: "", indexable: false },
    title: b.name,
    subtitle: b.subtitle,
    cover: { kind: "image", src: u(GALLERY[(index * 2) % GALLERY.length], 1600), alt: `${b.name}: ${b.subtitle}`, width: 1920, height: 1433 },
    intro: index === 0 ? FIRST.intro : `${b.name} came to us with a clear ambition and no visual language to carry it.\n\nWe shaped the brand from the first sketch: mark, colour, type and the wider system around it.\n\nThe goal was an identity distinctive enough to remember and simple enough to grow.`,
    facts,
    logo: { background: b.tone, text: b.name },
    blocks,
    closing: index === 0 ? FIRST.closing : `${b.name} did not just get a new logo.\n\nIt got a complete visual foundation that can grow with it.\n\nOne brand language, built from scratch.`,
    footerFacts: facts,
    credits: [["Art direction", "Mira Lang"], ["Design", "Theo Marin"], ["Photography", "Studio team"]],
  };
});
