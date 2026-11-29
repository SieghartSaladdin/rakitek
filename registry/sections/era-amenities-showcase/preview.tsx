"use client";

import { EraAmenitiesShowcase } from "./component";

export default function EraAmenitiesShowcasePreview() {
  return (
    <EraAmenitiesShowcase
      id="amenities"
      ctaLabel="Book a call now"
      ctaHref="#book-call"
      showCta={true}
      tablistAriaLabel="Residence amenities"
      items={[
        {
          id: "gated-enclave",
          title: "Gated community",
          description:
            "Instead of corridors, walking paths connect the homes, making the enclave feel closer to private villas",
          imageSrc: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80&auto=format&fit=crop",
          imageAlt: "Landscaped gated Mediterranean community",
        },
        {
          id: "saltwater-pool",
          title: "Swimming Pool",
          description:
            "Saltwater lap pool, children splash basin, cedar sauna, outdoor jacuzzi, and open-air wellness shower framed by olive trees.",
          imageSrc: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=1600&q=80&auto=format&fit=crop",
          imageAlt: "Mediterranean saltwater swimming pool",
        },
        {
          id: "underground-parking",
          title: "Parking area",
          description:
            "Private underground bays with dedicated storage rooms and pre-installation for rapid electric vehicle charging.",
          imageSrc: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1600&q=80&auto=format&fit=crop",
          imageAlt: "Private residence architectural courtyard arrival",
        },
        {
          id: "spa-gym",
          title: "Spa & gym",
          description:
            "Reserved exclusively for residents and invited guests, supporting a slower, restorative rhythm throughout every season.",
          imageSrc: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80&auto=format&fit=crop",
          imageAlt: "Minimalist spa and gym pavilion",
        },
        {
          id: "botanical-gardens",
          title: "Landscaping",
          description:
            "Native bougainvillea, lavender, and stone-terraced greenery soften the facades and bind each residence to the coastal terrain.",
          imageSrc: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&q=80&auto=format&fit=crop",
          imageAlt: "Lush Mediterranean architectural landscaping",
        },
      ]}
    />
  );
}
