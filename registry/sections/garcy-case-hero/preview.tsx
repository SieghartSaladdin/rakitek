"use client";

import { GarcyCaseHero } from "./component";

export default function GarcyCaseHeroPreview() {
  return (
    <GarcyCaseHero
      id="case"
      layout="standalone"
      coverSrc="https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=1400&q=80&auto=format&fit=crop"
      coverAlt="Lumen skincare bottle held against a pastel wall"
      intro={"Lumen started without an established visual language.\n\nWe built the brand from the ground up: mark, wordmark, colour, type, packaging and the wider system around the products.\n\nThe goal was an identity distinctive enough to be remembered, but simple enough to grow with the company."}
      facts={[["Client", "Lumen"], ["Field", "Wellness"], ["Services", "Brand identity, Logo design, Packaging design, Visual system"]]}
      title="Lumen"
      subtitle="Building a brand from the first mark"
      logoText="Lumen"
      logoBackground="rgb(7, 64, 33)"
      showLogo={true}
      backLabel="Back"
      backHref="#work"
      showBack={true}
      fixedBack={false}
    />
  );
}
