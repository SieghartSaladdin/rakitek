"use client";

import { FhouseLandingPage } from "./component";
import { DEMO_OFFERINGS } from "./demo-data";

export default function FhouseLandingPagePreview() {
  return (
    <FhouseLandingPage
      id="home"
      navbar={{
        brandName: "Keystone",
        brandHref: "#home",
        secondaryCtaLabel: "Contact Us",
        secondaryCtaHref: "#footer",
        primaryCtaLabel: "Apply Now",
        primaryCtaHref: "#footer",
      }}
      hero={{
        titleLines: ["Opening", "More", "Doors"],
        subheadPrefix: "Smart Capital Built For ",
        subheadHighlight: "Data-Driven Investors",
        ctaLabel: "Apply Now",
        ctaHref: "#footer",
        desktopImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80",
        mobileImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
        showPhonePreview: true,
      }}
      about={{
        brandWord: "Keystone",
        featureImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
      }}
      offerings={DEMO_OFFERINGS}
      programsBanner={{
        title: "Programs",
        subtitle: "Modern Investment Finance",
        supportCopy: "Capital That's Ready When You Are",
        ctaLabel: "Our Offerings",
        ctaHref: "#rental",
        backgroundImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1920&q=80",
      }}
      clients={{
        brandWord: "Keystone",
        showThreeEmblem: true,
        showCoverageGrid: true,
      }}
      approachProcess={{
        approachHeading: "Modern Financing",
        plotImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
        processImage: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80",
        ctaBrandWord: "Northstone",
      }}
      techShowcase={{
        titleLines: ["Tech", "powered"],
        backgroundImage: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1920&q=80",
      }}
      footer={{
        brandWordmark: "Keystone",
        email: "hello@keystonecapital.co",
        emailHref: "mailto:hello@keystonecapital.co",
        phone: "(212) 555-0194",
        phoneHref: "tel:2125550194",
        bannerCtaLabel: "Keystone® Programs",
        copyrightText: "© 2025 Keystone",
        featureImage: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=80",
      }}
    />
  );
}
