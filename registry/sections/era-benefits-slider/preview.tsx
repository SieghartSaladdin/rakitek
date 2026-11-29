"use client";

import { EraBenefitsSlider } from "./component";

export default function EraBenefitsSliderPreview() {
  return (
    <EraBenefitsSlider
      id="benefits"
      autoAdvanceMs={6000}
      showPagination={true}
      showCaption={true}
      prevAriaLabel="Previous benefit slide"
      nextAriaLabel="Next benefit slide"
      slides={[
        {
          id: "coastal-setting",
          title: "Real-Life Location",
          description:
            "Positioned between sunlit sandy beaches, championship golf fairways, and established wellness clubs, offering a rare balance of quiet seclusion and direct access to Mediterranean living.",
          caption: "Designed as a community, not a complex",
          imageSrc: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80&auto=format&fit=crop",
          imageAlt: "Sunlit coastal villa overlooking private gardens",
        },
        {
          id: "built-to-last",
          title: "Built to stay",
          description:
            "Drawing on timeless coastal architecture, the residences pair natural limestone, warm timber, and mature gardens crafted to mature gracefully over decades.",
          caption: "Designed as a community, not a complex",
          imageSrc: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80&auto=format&fit=crop",
          imageAlt: "Modern limestone terrace opening to garden",
        },
        {
          id: "boutique-scale",
          title: "Boutique concept",
          description:
            "A low-density gated enclave of 25 residences arranged around landscaped walking paths, daylight, and tranquil everyday wellbeing.",
          caption: "Designed as a community, not a complex",
          imageSrc: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&q=80&auto=format&fit=crop",
          imageAlt: "Boutique Mediterranean pool courtyard",
        },
      ]}
    />
  );
}
