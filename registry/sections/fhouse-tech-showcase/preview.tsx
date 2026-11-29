"use client";

import { FhouseTechShowcase } from "./component";

export default function FhouseTechShowcasePreview() {
  return (
    <FhouseTechShowcase
      id="preview-tech-showcase"
      titleLines={["Tech", "powered"]}
      subheadTitle="Discover Tech-Driven Financing"
      subheadBody="Use real-time analytics for instant deal evaluation. Our platform delivers clear projections, scoring opportunities on demand and giving you the confidence to grow."
      ctaLabel="Our Programs"
      ctaHref="#programs"
      showCta={true}
      backgroundImage="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1920&q=80"
      backgroundAlt="Dark architectural concrete forms"
    />
  );
}
