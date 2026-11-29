"use client";

import { FhousePillButton } from "./component";

export default function FhousePillButtonPreview() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center", justifyContent: "center" }}>
      <FhousePillButton
        id="preview-pill-grey"
        label="Contact Us"
        href="#contact"
        variant="grey"
        showArrow={true}
      />
      <FhousePillButton
        id="preview-pill-concrete"
        label="Apply Now"
        href="#apply"
        variant="concrete"
        showArrow={true}
      />
      <FhousePillButton
        id="preview-pill-purple"
        label="Get Started"
        href="#start"
        variant="purple"
        showArrow={true}
      />
      <FhousePillButton
        id="preview-pill-white"
        label="Our Offerings"
        href="#offerings"
        variant="white"
        showArrow={true}
      />
    </div>
  );
}
