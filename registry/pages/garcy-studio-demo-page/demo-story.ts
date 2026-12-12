import type { GarcyTestimonial } from "@registry/sections/garcy-approach-story/component";

const u = (id: string, w: number) => `https://images.unsplash.com/${id}?w=${w}&q=75&auto=format&fit=crop`;
const face = (id: string) => `https://images.unsplash.com/${id}?w=200&h=200&q=80&auto=format&fit=crop`;

/** `*word*` is set in the italic accent, `\n` breaks the line. */
export const DEMO_PARAGRAPHS = [
  "You already know the *difference.*\nBetween a brand that fits and one that defines.",
  "People now meet your brand long before they meet you. Someone asks who to trust, who to hire, who is worth it. You want to be on that list. But the first click is only the beginning. If the brand does not deliver, you are out.",
  "The brands that win get mentioned, clicked, chosen, because when someone lands they find exactly what was promised. And then some.",
  "That is what you are after. Something that stops people mid-scroll, mid-street, mid-conversation. A brand that feels like you on your best day, no apologies. Something people bring up later.",
  "You cannot play it safe now.\nThe average is already covered.",
];

const NAMES = ["NORTHWIND", "Lumen", "ATLAS", "orbit", "Quarry", "CIVIC LAB", "MOSS CO", "TERN", "Fieldnote", "HARBOR", "kite", "Solace", "PIER", "Vela", "OAKS"];
const logo = (name: string, i: number) => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${name.length * 15 + 8}' height='32'><text x='4' y='23' textLength='${name.length * 15}' lengthAdjust='spacingAndGlyphs' fill='white' fill-opacity='.85' font-family='Arial, sans-serif' font-size='20' font-weight='${i % 2 ? 700 : 400}'>${name}</text></svg>`;
  return { name, src: `data:image/svg+xml,${encodeURIComponent(svg)}` };
};
/** Neutral wordmarks (fifteen, like the source: eleven on the wall, four rotate in). */
export const DEMO_LOGOS = NAMES.map(logo);

export const DEMO_TESTIMONIALS: GarcyTestimonial[] = [
  { kind: "text", id: "ana", headline: "From where we started to where we are now, the difference is night and day.", quote: "They took a rough mock-up and an idea and turned it into something better than we had imagined.", person: "Ana Kovac", role: "Head of Marketing", company: "Northwind", avatar: face("photo-1494790108377-be9c29b29330"), tags: ["Branding", "Website design", "Strategy"] },
  { kind: "video", id: "lukas", person: "Lukas Weber", role: "CEO", company: "Woodland Research", poster: u("photo-1507003211169-0a1dd7228f2d", 700) },
  { kind: "text", id: "maja", headline: "Our new brand lifted us to a whole new level.", quote: "It confirmed our credibility with partners and opened doors to work we could not reach before. It also gave us a steady base to fund our long-term plans.", person: "Maja Novak", role: "Project Lead", company: "Civic Lab", avatar: face("photo-1438761681033-6461ffad8d80"), tags: ["Branding", "Website design"] },
  { kind: "video", id: "daniel", person: "Daniel Roth", role: "Head of Marketing", company: "Orbit Pay", poster: u("photo-1472099645785-5658abf4ff4e", 700) },
  { kind: "text", id: "martin", headline: "Always impressed by their ability to deliver something extra.", quote: "The collaboration is smooth and the work is always finished on time and with care.", person: "Martin Sova", role: "CEO", company: "Tern Travel", avatar: face("photo-1500648767791-00dcc994a43e"), tags: ["Website design", "User experience"] },
  { kind: "text", id: "nina", headline: "A full package of services, and that is a real benefit.", quote: "We do not just get screens. We get into real discussions about user needs and the brand.", person: "Nina Hale", role: "Product Owner", company: "Moss & Co", avatar: face("photo-1544005313-94ddf0286df2"), tags: ["User experience", "App design"] },
  { kind: "text", id: "pavel", headline: "One of the best rebrands I have seen in our field.", quote: "We always had calm, open discussions where we could challenge each other and the project.", person: "Paul Marek", role: "Head of Marketing", company: "Atlas Group", avatar: face("photo-1506794778202-cad84cf45f1d"), tags: ["Branding", "Strategy"] },
  { kind: "text", id: "leo", headline: "They rebuilt our website and our growth followed.", quote: "We need very quick back and forth, and they keep up every time.", person: "Leo Brandt", role: "CEO", company: "Kite Research", avatar: face("photo-1507003211169-0a1dd7228f2d"), tags: ["Branding", "Website design", "User experience"] },
];
