"use client";

import { EraQuoteBanner } from "./component";

export default function EraQuoteBannerPreview() {
  return (
    <EraQuoteBanner
      id="quote"
      quote="Instead of corridors, walking paths connect the homes, making the enclave feel closer to private villas"
      author="Architecture Studio"
      role="Solara Residences"
      imageSrc="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1600&q=80&auto=format&fit=crop"
      imageAlt="Architectural courtyard with flowering vines beside a calm swimming pool and palms"
      showQuoteIcon={true}
      showAuthor={true}
    />
  );
}
