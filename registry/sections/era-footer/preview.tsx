"use client";

import { EraFooter } from "./component";

export default function EraFooterPreview() {
  return (
    <EraFooter
      id="footer"
      toTopLabel="To top"
      toTopHref="#hero"
      showToTop={true}
      phoneDisplay="+34 951 004 280"
      phoneHref="tel:+34951004280"
      officeLabel="Sales office"
      officeAddress="Paseo Maritimo 14, Coastal Bay"
      officeMapHref="#contact"
      showOffice={true}
      brandName="Solara Residences."
      copyrightText="©2026 All rights reserved"
      legalLinks={[
        { label: "Privacy policy", href: "#privacy" },
        { label: "Cookies policy", href: "#cookies" },
        { label: "Legal notice", href: "#legal" },
      ]}
      creditPrefix="Crafted by"
      creditName="Atelier Solara"
      creditHref="#studio"
      showCredit={true}
    />
  );
}
