"use client";

import { GarcyTestimonialCard } from "./component";

export default function GarcyTestimonialCardPreview() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 5, justifyContent: "center", padding: 40, borderRadius: 20, background: "linear-gradient(145deg, var(--rk-surface-elevated) 4%, var(--rk-bg) 91%)" }}>
      <GarcyTestimonialCard
        item={{ kind: "text", id: "ana", headline: "From where we started to where we are now, the difference is night and day.", quote: "They took a rough mock-up and an idea and turned it into something better than we had imagined.", person: "Ana Kovac", role: "Head of Marketing", company: "Northwind", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&q=80&auto=format&fit=crop", tags: ["Branding", "Website design", "Strategy"] }}
        playLabel={(person) => `Play ${person}'s testimonial`}
        engine={true}
      />
      <GarcyTestimonialCard
        item={{ kind: "video", id: "lukas", person: "Lukas Weber", role: "CEO", company: "Woodland Research", poster: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=75&auto=format&fit=crop" }}
        playLabel={(person) => `Play ${person}'s testimonial`}
        engine={true}
      />
    </div>
  );
}
