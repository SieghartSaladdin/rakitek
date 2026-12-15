import type { TestimonialRef } from "./TestimonialCard";

const WORDS = "We agree on the goal first, then shape the work in short steps with your team. Each review ends with clear decisions, so the next round starts from solid ground. You keep the files, the rules and the reasoning behind every choice, and we stay close while the new identity settles in.".split(" ");
/** Neutral copy with the same lengths as the source service page, so every block wraps the same way. */
export function sized(n: number, offset = 0) {
  let s = "", w = offset;
  while (s.length < n) s += (s ? " " : "") + WORDS[w++ % WORDS.length];
  return s.length > n && s.lastIndexOf(" ") > 0 ? s.slice(0, s.lastIndexOf(" ")) + "." : s;
}

export const DEMO_PROCESS = { title: "A distinctive identity. A system you can actually use.", items: ["Brand strategy and creative direction", "Logo, typography and colour systems", "Packaging and label design", "Brand guidelines and applications"], text: sized(300) };
export const DEMO_FAQS = [
  { question: "What should I expect from a branding project?", answer: sized(284) },
  { question: "Will I receive the final design files?", answer: sized(141, 16) },
  { question: "Can you help as our brand grows?", answer: sized(126, 30) },
  { question: "How long will the project take?", answer: sized(146) },
  { question: "How will we work together?", answer: sized(219, 16) },
];
export const DEMO_CLOSING = { text: sized(184, 16), ctaLabel: "Get in touch", ctaHref: "#contact" };

const face = (id: string) => `https://images.unsplash.com/${id}?w=200&h=200&q=80&auto=format&fit=crop`;
export const DEMO_TESTIMONIALS: TestimonialRef[] = [
  { kind: "text", id: "ana", headline: "From where we started to where we are now, the difference is night and day.", quote: "They took a rough mock-up and an idea and turned it into something better than we had imagined.", person: "Ana Kovac", role: "Head of Marketing", company: "Northwind", avatar: face("photo-1494790108377-be9c29b29330"), tags: ["Branding", "Website design", "Strategy"] },
  { kind: "video", id: "lukas", person: "Lukas Weber", role: "CEO", company: "Woodland Research", poster: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=75&auto=format&fit=crop" },
  { kind: "text", id: "maja", headline: "Our new brand lifted us to a whole new level.", quote: "It confirmed our credibility with partners and opened doors to work we could not reach before.", person: "Maja Novak", role: "Project Lead", company: "Civic Lab", avatar: face("photo-1438761681033-6461ffad8d80"), tags: ["Branding", "Website design"] },
];
