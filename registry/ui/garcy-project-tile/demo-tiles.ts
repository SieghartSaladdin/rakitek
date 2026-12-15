import type { CaseStudy } from "./ServiceProjects";

const u = (id: string) => `https://images.unsplash.com/${id}?w=900&q=75&auto=format&fit=crop`;

/** Neutral sample tiles (Unsplash photos, invented studios). */
export const DEMO_TILES: CaseStudy[] = [
  { slug: "harbor", name: "Harbor Boat Club", services: ["Branding", "Website design", "Strategy"], cardImage: u("photo-1586023492125-27b2c045efd7"), href: "#case/harbor" },
  { slug: "fieldnote", name: "Fieldnote", services: ["Product design", "User experience"], cardImage: u("photo-1497366216548-37526070297c"), href: "#case/fieldnote" },
  { slug: "lumen", name: "Lumen Clinic", services: ["Branding", "Packaging"], cardImage: u("photo-1524758631624-e2822e304c36"), href: "#case/lumen" },
];
