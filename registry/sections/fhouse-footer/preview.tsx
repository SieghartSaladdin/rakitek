"use client";

import { FhouseFooter } from "./component";

export default function FhouseFooterPreview() {
  return (
    <FhouseFooter
      id="preview-footer"
      links={[
        { label: "Programs", href: "#programs" },
        { label: "Careers", href: "#approach" },
        { label: "Contact", href: "#footer" },
      ]}
      secondaryCtaLabel="Contact Us"
      secondaryCtaHref="#footer"
      showSecondaryCta={true}
      primaryCtaLabel="Apply Now"
      primaryCtaHref="#apply"
      showPrimaryCta={true}
      email="hello@keystonecapital.co"
      emailHref="mailto:hello@keystonecapital.co"
      phone="(212) 555-0194"
      phoneHref="tel:2125550194"
      brandWordmark="Keystone"
      brandMark="®"
      featureImage="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=80"
      featureImageAlt="Architectural row of brick residential townhomes"
      bannerCtaLabel="Keystone® Programs"
      bannerCtaHref="#programs"
      showBannerCta={true}
      copyrightText="© 2025 Keystone"
      creditPrefix="Built by "
      creditLabel="Studio"
      creditHref="#home"
      showCredit={true}
    />
  );
}
