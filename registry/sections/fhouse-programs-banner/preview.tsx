"use client";

import { FhouseProgramsBanner } from "./component";

export default function FhouseProgramsBannerPreview() {
  return (
    <FhouseProgramsBanner
      id="preview-programs-banner"
      title="Programs"
      subtitle="Modern Investment Finance"
      supportCopy="Capital That's Ready When You Are"
      ctaLabel="Our Offerings"
      ctaHref="#offerings"
      showCta={true}
      backgroundImage="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1920&q=80"
      backgroundAlt="Architectural roofline silhouette against clear sky"
    />
  );
}
