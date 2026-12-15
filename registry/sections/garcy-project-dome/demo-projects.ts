import type { GarcyDomeProject } from "./component";

const u = (id: string) => `https://images.unsplash.com/${id}?w=900&q=75&auto=format&fit=crop`;

/** Neutral sample projects (Unsplash photos, invented studios) in place of the source's client work. */
export const DEMO_PROJECTS: GarcyDomeProject[] = [
  { id: "harbor", name: "Harbor Rowing Club", services: ["Branding", "Website design", "Strategy"], cardImage: u("photo-1586023492125-27b2c045efd7"), href: "#case/harbor" },
  { id: "moss", name: "Moss & Co", services: ["Branding", "Packaging", "Strategy"], cardImage: u("photo-1493663284031-b7e3aefcae8e"), href: "#case/moss" },
  { id: "lumen", name: "Lumen Clinic", services: ["Branding", "Packaging"], cardImage: u("photo-1524758631624-e2822e304c36"), href: "#case/lumen" },
  { id: "atlas", name: "Atlas Architects", services: ["Visual identity", "Brand guidelines"], cardImage: u("photo-1517245386807-bb43f82c33c4"), href: "#case/atlas" },
  { id: "fieldnote", name: "Fieldnote", services: ["Product design", "User experience"], cardImage: u("photo-1497366216548-37526070297c"), href: "#case/fieldnote" },
  { id: "civic", name: "Civic Lab", services: ["Naming", "Brand identity"], cardImage: u("photo-1505693416388-ac5ce068fe85"), href: "#case/civic" },
  { id: "orbit", name: "Orbit Pay", services: ["Product design", "Brand digital"], cardImage: u("photo-1556761175-5973dc0f32e7"), href: "#case/orbit" },
  { id: "tern", name: "Tern Travel", services: ["Website design", "Art direction"], cardImage: u("photo-1522071820081-009f0129c71c"), href: "#case/tern" },
  { id: "quarry", name: "Quarry", services: ["Art direction", "Editorial design"], cardImage: u("photo-1600880292203-757bb62b4baf"), href: "#case/quarry" },
];
