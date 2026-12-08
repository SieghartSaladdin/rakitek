"use client";

import { GarcyTestimonialRail } from "./component";

const face = (id: string) => `https://images.unsplash.com/${id}?w=120&h=120&q=80&auto=format&fit=crop`;

export default function GarcyTestimonialRailPreview() {
  return (
    <GarcyTestimonialRail
      id="testimonials"
      layout="standalone"
      label="Client testimonials. Drag or use left and right arrows."
      entrance={true}
      className=""
      items={[
        { kind: "quote", headline: "From where we started to where we are now, the difference is night and day.", quote: "They took a rough mock-up and an idea and turned it into something better than we had imagined.", tags: ["Branding", "Website design", "Strategy"], person: { name: "Ana Kovac", role: "Head of Marketing", company: "Northwind", avatarSrc: face("photo-1494790108377-be9c29b29330") } },
        { kind: "video", person: { name: "Lukas Weber", role: "CEO", company: "Fieldnote Research" }, posterSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=80&auto=format&fit=crop", playLabel: "Play Lukas Weber's testimonial" },
        { kind: "quote", headline: "Our new brand lifted us to a whole new level.", quote: "It confirmed our credibility with partners and opened doors to work we could not reach before.", tags: ["Branding", "Website design"], person: { name: "Maja Novak", role: "Project Lead", company: "Civic Lab", avatarSrc: face("photo-1438761681033-6461ffad8d80") } },
        { kind: "video", person: { name: "Daniel Roth", role: "Head of Marketing", company: "Orbit Pay" }, posterSrc: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=700&q=80&auto=format&fit=crop", playLabel: "Play Daniel Roth's testimonial" },
        { kind: "quote", headline: "Always impressed by their ability to deliver something extra.", quote: "The collaboration is smooth and the work is always finished on time and with care.", tags: ["Website design", "User experience"], person: { name: "Martin Sova", role: "CEO", company: "Tern Travel", avatarSrc: face("photo-1500648767791-00dcc994a43e") } },
        { kind: "quote", headline: "A whole package of skills, and a really big brain.", quote: "Not only beautiful screens, but also the difficult conversations that shape a product.", tags: ["Product design", "Branding"], person: { name: "Eva Lind", role: "Product Owner", company: "Quarry", avatarSrc: face("photo-1544005313-94ddf0286df2") } },
      ]}
    />
  );
}
