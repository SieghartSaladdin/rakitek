const u = (id: string, w = 900) => `https://images.unsplash.com/${id}?w=${w}&q=75&auto=format&fit=crop`;
const face = (id: string) => `https://images.unsplash.com/${id}?w=200&h=200&q=80&auto=format&fit=crop`;

const GALLERY = [
  "photo-1586023492125-27b2c045efd7", "photo-1497366216548-37526070297c", "photo-1524758631624-e2822e304c36", "photo-1517245386807-bb43f82c33c4",
  "photo-1493663284031-b7e3aefcae8e", "photo-1505693416388-ac5ce068fe85", "photo-1556761175-5973dc0f32e7", "photo-1522071820081-009f0129c71c",
  "photo-1600880292203-757bb62b4baf", "photo-1531403009284-440f080d1e12", "photo-1542744173-8e7e53415bb0", "photo-1553877522-43269d4ea984",
  "photo-1519389950473-47ba0277781c", "photo-1504384308090-c894fdcc538d", "photo-1529156069898-49953e39b3ac", "photo-1515378791036-0648a3ef77b2",
  "photo-1556761175-b413da4baf72", "photo-1552664730-d307ca884978", "photo-1600585154340-be6161a56a0c", "photo-1499951360447-b19be8fe80f5",
];

/** Neutral sample media for the demo page (no client work). */
export const DEMO_MEDIA = {
  intro: u("photo-1517248135467-4c7edcad34c4", 1920),
  reelPoster: u("photo-1524758631624-e2822e304c36", 1920),
  faces: [face("photo-1544005313-94ddf0286df2"), face("photo-1506794778202-cad84cf45f1d"), face("photo-1438761681033-6461ffad8d80"), face("photo-1500648767791-00dcc994a43e")],
  gallery: GALLERY.map((id) => u(id, 420)),
  /** Large crops of the same photos for the case pages. */
  caseImages: GALLERY.map((id) => u(id, 1600)),
  projects: [
    { name: "Harbor Rowing Club", services: ["Branding", "Website design", "Strategy"], imageSrc: u(GALLERY[0]), href: "#case/harbor" },
    { name: "Fieldnote", services: ["Product design", "User experience"], imageSrc: u(GALLERY[1]), href: "#case/fieldnote" },
    { name: "Lumen Clinic", services: ["Branding", "Packaging"], imageSrc: u(GALLERY[2]), href: "#case/lumen" },
    { name: "Atlas Architects", services: ["Visual identity", "Brand guidelines"], imageSrc: u(GALLERY[3]), href: "#case/atlas" },
    { name: "Moss & Co", services: ["Branding", "Packaging", "Strategy"], imageSrc: u(GALLERY[4]), href: "#case/moss" },
    { name: "Civic Lab", services: ["Naming", "Brand identity"], imageSrc: u(GALLERY[5]), href: "#case/civic" },
    { name: "Orbit Pay", services: ["Product design", "Brand digital"], imageSrc: u(GALLERY[6]), href: "#case/orbit" },
    { name: "Tern Travel", services: ["Website design", "Art direction"], imageSrc: u(GALLERY[7]), href: "#case/tern" },
    { name: "Quarry", services: ["Art direction", "Editorial design"], imageSrc: u(GALLERY[8]), href: "#case/quarry" },
  ],
  testimonials: [
    { kind: "quote" as const, headline: "From where we started to where we are now, the difference is night and day.", quote: "They took a rough mock-up and an idea and turned it into something better than we had imagined.", tags: ["Branding", "Website design", "Strategy"], person: { name: "Ana Kovac", role: "Head of Marketing", company: "Northwind", avatarSrc: face("photo-1494790108377-be9c29b29330") } },
    { kind: "video" as const, person: { name: "Lukas Weber", role: "CEO", company: "Fieldnote Research" }, posterSrc: u("photo-1507003211169-0a1dd7228f2d", 700), playLabel: "Play Lukas Weber's testimonial" },
    { kind: "quote" as const, headline: "Our new brand lifted us to a whole new level.", quote: "It confirmed our credibility with partners and opened doors to work we could not reach before.", tags: ["Branding", "Website design"], person: { name: "Maja Novak", role: "Project Lead", company: "Civic Lab", avatarSrc: face("photo-1438761681033-6461ffad8d80") } },
    { kind: "video" as const, person: { name: "Daniel Roth", role: "Head of Marketing", company: "Orbit Pay" }, posterSrc: u("photo-1472099645785-5658abf4ff4e", 700), playLabel: "Play Daniel Roth's testimonial" },
    { kind: "quote" as const, headline: "Always impressed by their ability to deliver something extra.", quote: "The collaboration is smooth and the work is always finished on time and with care.", tags: ["Website design", "User experience"], person: { name: "Martin Sova", role: "CEO", company: "Tern Travel", avatarSrc: face("photo-1500648767791-00dcc994a43e") } },
  ],
  team: [
    { imageSrc: u("photo-1494790108377-be9c29b29330", 600), alt: "Mira Lang", role: "Studio Manager", name: "Mira Lang", email: "hello@northwind.studio" },
    { imageSrc: u("photo-1497366216548-37526070297c", 600), alt: "Inside the studio" },
    { imageSrc: u("photo-1507003211169-0a1dd7228f2d", 600), alt: "Jonas Berg", role: "Managing Director", name: "Jonas Berg", href: "#studio", email: "hello@northwind.studio" },
    { imageSrc: u("photo-1500648767791-00dcc994a43e", 600), alt: "Theo Marin", role: "Lead Designer", name: "Theo Marin", email: "hello@northwind.studio" },
    { imageSrc: u("photo-1524758631624-e2822e304c36", 600), alt: "Studio terrace" },
  ],
};
