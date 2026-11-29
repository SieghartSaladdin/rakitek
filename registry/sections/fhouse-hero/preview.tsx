"use client";

import { FhouseHero } from "./component";

export default function FhouseHeroPreview() {
  return (
    <FhouseHero
      id="preview-hero"
      titleLines={["Opening", "More", "Doors"]}
      subheadPrefix="Smart Capital Built For "
      subheadHighlight="Data-Driven Investors"
      ctaLabel="Apply Now"
      ctaHref="#apply"
      desktopImage="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
      mobileImage="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
      imageAlt="Modern residential architecture dusk exterior"
      showPhonePreview={true}
      phoneAddress="9876 Lexington Ave"
      phoneLocation="New York, NY 11221"
      phoneValuationLabel="Current Value"
      phoneValuationValue="$950K"
      phonePriorLabel="Last Year"
      phonePriorValue="$917K"
      phoneHorizonLabel="5 Years"
      phoneHorizonValue="$1.19M"
      phoneRows={[
        { label: "Status", value: "Clear To Close", isBadge: true },
        { label: "Loan Purpose", value: "Purchase" },
        { label: "Term", value: "30 Years I/O" },
        { label: "Loan Amount", value: "$755,929" },
        { label: "LTV", value: "80%" },
        { label: "DSCR", value: "1.35" },
      ]}
    />
  );
}
