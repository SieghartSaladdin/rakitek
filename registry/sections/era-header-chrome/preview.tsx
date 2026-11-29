"use client";

import { EraHeaderChrome } from "./component";

export default function EraHeaderChromePreview() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--rk-accent)",
        position: "relative",
      }}
    >
      <EraHeaderChrome
        id="preview-header-chrome"
        tone="on-color"
        logoHref="#hero"
        logoAriaLabel="Back to top"
        badgeText="SOLARA RESIDENCES · SOLARA RESIDENCES · "
        primaryLinkLines={["Select", "a Residence"]}
        primaryLinkHref="#residences"
        primaryLinkAriaLabel="Select a Residence"
        secondaryLinks={[
          { label: "Book a call", href: "#book-call" },
          { label: "Contact", href: "#contact" },
        ]}
        showScrollRail={true}
        showScrollHint={true}
        scrollHintLabel="Scroll"
        menuLabel="Menu"
        closeLabel="Close"
        openMenuAriaLabel="Open menu"
        closeMenuAriaLabel="Close menu"
      />
    </div>
  );
}
