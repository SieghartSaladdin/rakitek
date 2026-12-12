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
