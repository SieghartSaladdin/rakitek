"use client";

import { EraSeaViewsCta } from "./component";

export default function EraSeaViewsCtaPreview() {
  return (
    <EraSeaViewsCta
      id="sea-views-cta"
      description="A brief conversation is enough to understand which residence fits your life, whether as a coastal retreat, a seasonal home, or a sanctuary to return to year after year."
      titleLines={["Perfect", "sea views"]}
      subtitle="From rooftop terraces"
      ctaLabel="View available residences"
      ctaHref="#residences"
      imageSrc="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&q=80&auto=format&fit=crop"
      imageAlt="Mediterranean coastal horizon from elevated terrace"
      showDescription={true}
      showCta={true}
    />
  );
}
