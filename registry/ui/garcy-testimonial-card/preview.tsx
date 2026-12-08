"use client";

import { GarcyTestimonialCard } from "./component";

export default function GarcyTestimonialCardPreview() {
  return (
    <div style={{ display: "flex", gap: 5, justifyContent: "center", padding: 48, borderRadius: 20, background: "linear-gradient(145deg, var(--rk-surface-elevated) 4%, var(--rk-bg) 91%)" }}>
      <GarcyTestimonialCard
        kind="quote"
        as="article"
        headline="From where we started to where we are now, the difference is night and day."
        quote="They took a rough mock-up and an idea and turned it into something better than we had imagined."
        tags={["Branding", "Website design", "Strategy"]}
        person={{ name: "Ana Kovac", role: "Head of Marketing", company: "Northwind", avatarSrc: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80&auto=format&fit=crop" }}
        className=""
      />
      <GarcyTestimonialCard
        kind="video"
        person={{ name: "Lukas Weber", role: "CEO", company: "Fieldnote Research" }}
        posterSrc="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=80&auto=format&fit=crop"
        loopSrc=""
        fullVideoSrc="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
        playLabel="Play Lukas Weber's testimonial"
        closeLabel="Close"
      />
    </div>
  );
}
