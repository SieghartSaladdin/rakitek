"use client";

import { GarcyApproachStory } from "./component";

const face = (id: string) => `https://images.unsplash.com/${id}?w=120&h=120&q=80&auto=format&fit=crop`;
const NAMES = ["NORTHWIND", "Lumen", "ATLAS", "orbit", "Quarry", "CIVIC LAB", "MOSS CO", "TERN", "Fieldnote", "HARBOR", "kite", "Solace", "PIER"];
const logo = (name: string, i: number) => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${name.length * 15 + 8}' height='32'><text x='4' y='23' textLength='${name.length * 15}' lengthAdjust='spacingAndGlyphs' fill='white' fill-opacity='.85' font-family='Arial, sans-serif' font-size='20' font-weight='${i % 2 ? 700 : 400}'>${name}</text></svg>`;
  return { src: `data:image/svg+xml,${encodeURIComponent(svg)}`, alt: name };
};

export default function GarcyApproachStoryPreview() {
  return (
    <GarcyApproachStory
      id="approach"
      layout="standalone"
      ariaLabel="Our approach and client stories"
      paragraphs={[
        "You already know the *difference.*\nBetween a brand that fits and one that defines.",
        "People now meet your brand long before they meet you. Someone asks who to trust, who to hire, who is worth it. You want to be on that list. But the first click is only the beginning. If the brand does not deliver, you are out.",
        "The brands that win get mentioned, clicked, chosen, because when someone lands they find exactly what was promised. And then some.",
        "That is what you are after. Something that stops people mid-scroll, mid-street, mid-conversation. A brand that feels like you on your best day, no apologies. Something people bring up later.",
        "You cannot play it safe now.\nThe average is already covered.",
      ]}
      title={["For those", { before: "who", insert: "don’t", after: "want" }, "to play it safe."]}
      titleInsertWidth={60}
      logos={NAMES.map(logo)}
      showLogos={true}
      logosLabel="Selected clients"
      testimonials={[
        { kind: "quote", headline: "From where we started to where we are now, the difference is night and day.", quote: "They took a rough mock-up and an idea and turned it into something better than we had imagined.", tags: ["Branding", "Website design", "Strategy"], person: { name: "Ana Kovac", role: "Head of Marketing", company: "Northwind", avatarSrc: face("photo-1494790108377-be9c29b29330") } },
        { kind: "video", person: { name: "Lukas Weber", role: "CEO", company: "Fieldnote Research" }, posterSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=80&auto=format&fit=crop", playLabel: "Play Lukas Weber's testimonial" },
        { kind: "quote", headline: "Our new brand lifted us to a whole new level.", quote: "It confirmed our credibility with partners and opened doors to work we could not reach before.", tags: ["Branding", "Website design"], person: { name: "Maja Novak", role: "Project Lead", company: "Civic Lab", avatarSrc: face("photo-1438761681033-6461ffad8d80") } },
        { kind: "video", person: { name: "Daniel Roth", role: "Head of Marketing", company: "Orbit Pay" }, posterSrc: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=700&q=80&auto=format&fit=crop", playLabel: "Play Daniel Roth's testimonial" },
        { kind: "quote", headline: "Always impressed by their ability to deliver something extra.", quote: "The collaboration is smooth and the work is always finished on time and with care.", tags: ["Website design", "User experience"], person: { name: "Martin Sova", role: "CEO", company: "Tern Travel", avatarSrc: face("photo-1500648767791-00dcc994a43e") } },
      ]}
      showTestimonials={true}
      testimonialsLabel="Client testimonials. Drag or use left and right arrows."
      continueLabel="Continue to the studio"
      showContinue={true}
      onContinue={() => undefined}
      initialProgress={0}
    />
  );
}
