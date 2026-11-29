"use client";

import { EraApartmentTypes } from "./component";

export default function EraApartmentTypesPreview() {
  return (
    <EraApartmentTypes
      id="residence-types"
      autoAdvanceMs={6000}
      showSpecs={true}
      showCta={true}
      showPagination={true}
      prevAriaLabel="Previous residence type"
      nextAriaLabel="Next residence type"
      slides={[
        {
          id: "garden-basement",
          title: "Ground floor + basement",
          specs: [
            { label: "Bedrooms", value: "3" },
            { label: "Area up to", value: "178 - 202 m2" },
          ],
          description: "Private lower level, direct terrace access, and sunlit garden outlook.",
          ctaLabel: "Explore Ground + basement",
          href: "#residences",
          imageSrc: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format&fit=crop",
          imageAlt: "Ground floor and basement coastal residence",
        },
        {
          id: "garden-level",
          title: "Ground Floor",
          specs: [
            { label: "Bedrooms", value: "2" },
            { label: "Area up to", value: "97 - 104 m2" },
          ],
          description: "Step directly onto a sheltered terrace and manicured Mediterranean gardens.",
          ctaLabel: "Explore Ground floor",
          href: "#residences",
          imageSrc: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80&auto=format&fit=crop",
          imageAlt: "Ground floor garden terrace suite",
        },
        {
          id: "penthouse-duplex",
          title: "Penthouse duplex",
          specs: [
            { label: "Bedrooms", value: "2-3" },
            { label: "Area up to", value: "124 - 243 m2" },
          ],
          description: "Two elevated levels crowned by panoramic horizon views and a private rooftop solarium.",
          ctaLabel: "Explore Penthouses",
          href: "#residences",
          imageSrc: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80&auto=format&fit=crop",
          imageAlt: "Penthouse duplex rooftop solarium",
        },
      ]}
    />
  );
}
