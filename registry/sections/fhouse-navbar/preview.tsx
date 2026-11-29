"use client";

import { FhouseNavbar } from "./component";

export default function FhouseNavbarPreview() {
  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        background:
          "linear-gradient(160deg, color-mix(in srgb, var(--rk-highlight) 78%, var(--rk-fg)) 0%, color-mix(in srgb, var(--rk-fg) 84%, var(--rk-highlight)) 100%)",
      }}
    >
      <FhouseNavbar
        id="preview-navbar"
        brandName="Keystone"
        brandHref="#home"
        links={[
          { label: "About", href: "#about" },
          { label: "Programs", href: "#programs" },
          { label: "Clients", href: "#clients" },
          { label: "Approach", href: "#approach" },
          { label: "Tech", href: "#tech" },
        ]}
        mobileLinks={[
          { label: "About", href: "#about", number: "01" },
          { label: "Programs", href: "#programs", number: "02" },
          { label: "Approach", href: "#approach", number: "03" },
          { label: "Technology", href: "#tech", number: "04" },
          { label: "Contact", href: "#footer", number: "05" },
        ]}
        activeHref="#about"
        secondaryCtaLabel="Contact Us"
        secondaryCtaHref="#footer"
        showSecondaryCta={true}
        primaryCtaLabel="Apply Now"
        primaryCtaHref="#apply"
        primaryMobileLabel="Apply"
        showPrimaryCta={true}
        menuLabel="Menu"
        closeLabel="Close"
        navAriaLabel="Primary navigation"
      />
    </div>
  );
}
