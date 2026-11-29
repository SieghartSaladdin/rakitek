import type { EraHeroPin } from "@registry/sections/era-hero/component";
import type { EraBenefitSlide } from "@registry/sections/era-benefits-slider/component";
import type { EraResidenceTypeSlide } from "@registry/sections/era-apartment-types/component";
import type { EraAmenityItem } from "@registry/sections/era-amenities-showcase/component";
import type { EraProjectFactItem } from "@registry/sections/era-project-facts/component";

export interface EraSanctuaryDemoData {
  badgeText: string;
  primaryLinkLines: string[];
  hero: {
    titleLines: [string, string];
    scriptLocation: string;
    subtitleLeft: string;
    subtitleRight: string;
    ctaLabel: string;
    dayImage: string;
    nightImage: string;
    pins: EraHeroPin[];
  };
  benefits: EraBenefitSlide[];
  quote: {
    text: string;
    author: string;
    role: string;
    imageSrc: string;
  };
  residenceTypes: EraResidenceTypeSlide[];
  amenities: EraAmenityItem[];
  factsEyebrow: string;
  facts: EraProjectFactItem[];
  cta: {
    description: string;
    titleLines: [string, string];
    subtitle: string;
    ctaLabel: string;
    imageSrc: string;
  };
  footer: {
    phoneDisplay: string;
    phoneHref: string;
    officeLabel: string;
    officeAddress: string;
    brandName: string;
    copyrightText: string;
    creditPrefix: string;
    creditName: string;
  };
}

export const ERA_SANCTUARY_DEMO_DATA: EraSanctuaryDemoData = {
  badgeText: "SOLARA RESIDENCES · SOLARA RESIDENCES · ",
  primaryLinkLines: ["Select", "a Residence"],
  hero: {
    titleLines: ["Solara", "Residence"],
    scriptLocation: "Sardinia",
    subtitleLeft: "A place",
    subtitleRight: "to return to",
    ctaLabel: "View available residences",
    dayImage: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1800&q=80&auto=format&fit=crop",
    nightImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1800&q=80&auto=format&fit=crop",
    pins: [
      {
        id: "stone-craft",
        title: "Crafted to Endure",
        description:
          "Natural limestone facades chosen for timeless character, durability, and graceful coastal aging.",
        top: "62.5%",
        left: "57.5%",
      },
      {
        id: "natural-light",
        title: "Light & Flow",
        description:
          "Wide terraces and rooftop solariums draw coastal daylight deep into every open living room.",
        top: "58.3%",
        left: "26.9%",
      },
      {
        id: "private-sanctuary",
        title: "Private Sanctuary",
        description:
          "Garden footpaths link every residence directly, creating the calm feel of private coastal homes.",
        top: "73.2%",
        left: "76.6%",
        alignLeft: true,
      },
    ],
  },
  benefits: [
    {
      id: "coastal-setting",
      title: "Real-Life Location",
      description:
        "Positioned between quiet beaches, championship fairways, and established wellness clubs, offering calm privacy with direct access to Mediterranean living.",
      caption: "Designed as a community, not a complex",
      imageSrc: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80&auto=format&fit=crop",
      imageAlt: "Sunlit coastal residence overlooking gardens",
    },
    {
      id: "built-to-last",
      title: "Built to stay",
      description:
        "Drawing on timeless coastal architecture, the residences pair natural limestone, warm timber, and mature gardens crafted for decades.",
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
  ],
  quote: {
    text: "Instead of corridors, garden pathways link the residences, making the enclave feel closer to a collection of private homes than a standard building",
    author: "Architecture Studio",
    role: "Solara Residences",
    imageSrc: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1600&q=80&auto=format&fit=crop",
  },
  residenceTypes: [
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
    },
  ],
  amenities: [
    {
      id: "gated-enclave",
      title: "Gated community",
      description:
        "Instead of enclosed corridors, sunlit garden pathways link the residences, creating the calm privacy of individual coastal homes.",
      imageSrc: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80&auto=format&fit=crop",
    },
    {
      id: "saltwater-pool",
      title: "Swimming Pool",
      description:
        "Saltwater lap pool, children splash basin, cedar sauna, outdoor jacuzzi, and open-air wellness shower framed by olive trees.",
      imageSrc: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=1600&q=80&auto=format&fit=crop",
    },
    {
      id: "parking-area",
      title: "Parking area",
      description:
        "Private underground bays with dedicated storage rooms and pre-installation for rapid electric vehicle charging.",
      imageSrc: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1600&q=80&auto=format&fit=crop",
    },
    {
      id: "spa-gym",
      title: "Spa & gym",
      description:
        "Reserved exclusively for residents and invited guests, supporting a slower, restorative rhythm throughout every season.",
      imageSrc: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80&auto=format&fit=crop",
    },
    {
      id: "landscaping",
      title: "Landscaping",
      description:
        "Native bougainvillea, lavender, and stone-terraced greenery soften the facades and bind each residence to the coastal terrain.",
      imageSrc: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&q=80&auto=format&fit=crop",
    },
  ],
  factsEyebrow: "A place to live, to return year after year",
  facts: [
    {
      id: "developer",
      title: "Developer",
      description: "Helios Coastal Development Group.",
    },
    {
      id: "sales-advisory",
      title: "Sales & Marketing",
      description: "Solara Private Advisory.",
    },
    {
      id: "license",
      title: "License obtained",
      description:
        "All building permits and active municipal construction approvals are in place. Full documentation is open for review, with site visits available year-round.",
    },
    {
      id: "timeline",
      title: "2026",
      description:
        "Currently under construction. Phase one residences and landscaped communal gardens are underway, delivering completed turnkey homes on schedule.",
    },
  ],
  cta: {
    description:
      "A brief conversation is enough to understand which residence fits your life, whether as a coastal retreat, a seasonal home, or a sanctuary to return to year after year.",
    titleLines: ["Perfect", "sea views"],
    subtitle: "From rooftop terraces",
    ctaLabel: "View available residences",
    imageSrc: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&q=80&auto=format&fit=crop",
  },
  footer: {
    phoneDisplay: "+34 951 004 280",
    phoneHref: "tel:+34951004280",
    officeLabel: "Sales office",
    officeAddress: "Paseo Maritimo 14, Coastal Bay",
    brandName: "Solara Residences.",
    copyrightText: "©2026 All rights reserved",
    creditPrefix: "Crafted by",
    creditName: "Atelier Solara",
  },
};
