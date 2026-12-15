import type { TeamMember } from "./FinalScene";

const u = (id: string) => `https://images.unsplash.com/${id}?w=600&q=75&auto=format&fit=crop`;

/** Neutral sample team (Unsplash portraits, invented names) in place of the source studio's people. */
export const DEMO_TEAM: TeamMember[] = [
  { image: u("photo-1494790108377-be9c29b29330"), alt: "Mira Lang", role: "Studio Manager", name: "Mira Lang" },
  { image: u("photo-1497366216548-37526070297c"), alt: "Inside the studio" },
  { image: u("photo-1507003211169-0a1dd7228f2d"), alt: "Jonas Berg", role: "Managing Director", name: "Jonas Berg", profileHref: "#studio" },
  { image: u("photo-1500648767791-00dcc994a43e"), alt: "Theo Marin", role: "Lead Designer", name: "Theo Marin" },
  { image: u("photo-1524758631624-e2822e304c36"), alt: "Studio terrace" },
];
