"use client";

import { GarcyPersonChip } from "./component";

const card = { position: "relative" as const, width: 331, height: 120, borderRadius: 12, background: "color-mix(in srgb, var(--rk-fg) 8%, transparent)" };

export default function GarcyPersonChipPreview() {
  return (
    // The quote chip sits in a supplied-testimonial card in the source; data-garcy puts that card inside the copied CSS scope.
    <div data-garcy="" style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", padding: 40, borderRadius: 20, background: "var(--rk-bg)" }}>
      <div className="supplied-testimonial" style={card}>
        <GarcyPersonChip name="Ana Kovac" role="Head of Marketing" company="Northwind" avatarSrc="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&q=80&auto=format&fit=crop" />
      </div>
      <div style={card}>
        <GarcyPersonChip name="Lukas Weber" role="CEO" company="Woodland Research" onPlay={() => undefined} playLabel="Play Lukas Weber's testimonial" engine={true} />
      </div>
    </div>
  );
}
