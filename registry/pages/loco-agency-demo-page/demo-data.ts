import type { LocoBlendHeaderProps } from "@registry/sections/loco-blend-header/component";
import type { LocoHeroStageProps } from "@registry/sections/loco-hero-stage/component";
import type { LocoTrophySpotlightProps } from "@registry/sections/loco-trophy-spotlight/component";
import type { LocoFeaturedIndexProps } from "@registry/sections/loco-featured-index/component";
import type { LocoTeamManifestoProps } from "@registry/sections/loco-team-manifesto/component";
import type { LocoExtrasDirectoryProps } from "@registry/sections/loco-extras-directory/component";
import type { LocoEditorialFooterProps } from "@registry/sections/loco-editorial-footer/component";

export interface LocoAgencyDemoData {
  header: LocoBlendHeaderProps;
  hero: LocoHeroStageProps;
  spotlight: LocoTrophySpotlightProps;
  featured: LocoFeaturedIndexProps;
  manifesto: LocoTeamManifestoProps;
  extras: LocoExtrasDirectoryProps;
  footer: LocoEditorialFooterProps;
}

export const LOCO_AGENCY_DEMO_DATA: LocoAgencyDemoData = {
  header: {
    brandName: "Meridian",
    brandSuffix: "®",
    brandHref: "#top",
    links: [
      { label: "Work", href: "#featured-work" },
      { label: "Agency", href: "#team-manifesto" },
      { label: "Careers", href: "#team-manifesto" },
      { label: "Store", href: "#extras" },
    ],
    cta: { label: "Let's talk", href: "#footer" },
    showCta: true,
    showEmblem: true,
  },
  hero: {
    titleLine1: "Meridian®",
    titleLine2: "Digital-first Design Agency",
    backgroundAlt: "Crimson dark studio lighting backdrop",
    showLeadingStamp: true,
    stampLeftText: "OPS",
    stampTopRightText: "DES",
    stampBottomRightText: "DEV",
    showTrailingStamp: true,
    trailingCode: "STD",
  },
  spotlight: {
    yearsLabel: "©2008-2026",
    lines: ["Seven Years", "Running", "2018-2024"],
    ctaLabel: "The dynasty",
    ctaHref: "#featured-work",
    crestMonogram: "M",
    crestTopText: "DIGITAL CRAFT RECOGNITION",
    crestBottomText: "2018 - 2024",
  },
  featured: {
    heading: "Featured work",
    items: [
      {
        id: "solaris",
        fullTitle: "Solaris",
        leftWord: "Solaris",
        rightWord: "",
        href: "#featured-work",
        thumbnail:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=480&q=80",
      },
      {
        id: "northstar-collective",
        fullTitle: "Northstar Collective",
        leftWord: "Northstar",
        rightWord: "Collective",
        href: "#featured-work",
        thumbnail:
          "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=480&q=80",
      },
      {
        id: "the-harbor-house",
        fullTitle: "The Harbor House",
        leftWord: "The",
        rightWord: "Harbor House",
        href: "#featured-work",
        thumbnail:
          "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=480&q=80",
      },
      {
        id: "verve",
        fullTitle: "Verve",
        leftWord: "Verve",
        rightWord: "",
        href: "#featured-work",
        thumbnail:
          "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=480&q=80",
      },
      {
        id: "apex-motors",
        fullTitle: "Apex Motors",
        leftWord: "Apex",
        rightWord: "Motors",
        href: "#featured-work",
        thumbnail:
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=480&q=80",
      },
    ],
    allCtaLabel: "All Work",
    allCtaHref: "#featured-work",
  },
  manifesto: {
    headline:
      "Design and code are only tools of expression. What sets us and our work apart is people. We're a small group of creative thinkers who craft bespoke digital-first brand identities and experiences, tailor-made for you and your audience.",
    captionLines: ["Always looking", "for top shelf talent"],
    body: "From strategy to deployment and maintenance, we're the ultimate digital one-stop shop. Over the past 15 years, Meridian® has become a go-to for meaningful, inventive, results-driven digital experiences, web design and branding. Freshness guaranteed.",
    ctas: [
      { label: "Agency", href: "#team-manifesto", icon: "→" },
      { label: "Careers", href: "#team-manifesto", icon: "→" },
    ],
    members: [
      { name: "Claire Moreau", role: "Creative Director" },
      { name: "David Chen", role: "Design Lead" },
      { name: "Nadia Ouellet", role: "Technical Director" },
      { name: "Tomasz Kowalski", role: "Motion Designer" },
    ],
  },
  extras: {
    heading: "Extras",
    countLabel: "(13)",
    groups: [
      {
        title: "Articles",
        items: [
          { title: "Studio x Solaris : Innovation Needs a Companion", href: "#extras" },
          { title: "Studio x Chivalry: How We Became More Than Just Collaborators", href: "#extras" },
          { title: "Should I use smooth scroll choreography on my project?", href: "#extras" },
          { title: "Why we favor lean architectures over heavy abstractions", href: "#extras" },
          { title: "The evolution of the creative workspace as we know it", href: "#extras" },
          { title: "A few things your UX designer can learn from behavioral science", href: "#extras" },
        ],
      },
      {
        title: "Culture",
        items: [
          { title: "(2024) Studio Retreat in Kingston", href: "#extras" },
          { title: "(2023) Studio Retreat in Lisbon", href: "#extras" },
          { title: "(2022) Studio Retreat in Oaxaca", href: "#extras" },
          { title: "(2019) Studio Retreat in Kyoto", href: "#extras" },
          { title: "(2018) Studio Retreat in Reykjavik", href: "#extras" },
          { title: "(2017) Studio Retreat in Palma", href: "#extras" },
        ],
      },
      {
        title: "Store",
        items: [{ title: "Check out our gear", href: "#extras" }],
      },
    ],
    products: [
      {
        title: "Studio Edition White T-Shirt",
        price: 30,
        href: "#extras",
        imageSrc:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
      },
      {
        title: "Studio Edition Sand Cap",
        price: 25,
        href: "#extras",
        imageSrc:
          "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  footer: {
    menuLinks: [
      { label: "Work", href: "#featured-work" },
      { label: "Agency", href: "#team-manifesto" },
      { label: "Careers", href: "#team-manifesto" },
      { label: "Let's talk", href: "#footer" },
      { label: "Privacy", href: "#footer" },
    ],
    socialLinks: [
      { label: "Instagram", href: "#footer" },
      { label: "Twitter", href: "#footer" },
      { label: "LinkedIn", href: "#footer" },
      { label: "Behance", href: "#footer" },
      { label: "GitHub", href: "#footer" },
    ],
    externalLinks: [
      { label: "Store", href: "#extras" },
      { label: "Motion Kit", href: "#extras" },
      { label: "Annual trips", href: "#extras" },
      { label: "Archive", href: "#spotlight" },
    ],
    contact: {
      monogram: "M",
      addressLine1: "420",
      addressLine2: "Saint-Paul Ouest",
      city: "Montréal",
      region: "(QC)",
      country: "Canada",
      postalCode: "H2Y 2A7",
      latitude: "45.5017",
      longitude: "73.5540",
      mapsUrl: "#footer",
      telephoneLabel: "Telephone",
      phone: "+1 514 555 0192",
      phoneHref: "tel:+15145550192",
      phoneParts: ["514", "555", "0192"],
      emailLocal: "hello",
      emailDomain: "meridian.studio",
      copyright: "©2026",
    },
  },
};
