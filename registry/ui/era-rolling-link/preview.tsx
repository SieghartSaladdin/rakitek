"use client";

import { EraRollingLink } from "./component";

export default function EraRollingLinkPreview() {
  return (
    <div
      style={{
        minHeight: "40vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        justifyContent: "center",
        gap: "24px",
        background: "var(--rk-accent)",
        padding: "48px 64px",
      }}
    >
      <EraRollingLink
        id="preview-underline-link"
        href="#residences"
        lines={["Select", "a Residence"]}
        ariaLabel="Select a Residence"
        variant="underline"
        textSize="h6"
        tone="on-color"
      />
      <EraRollingLink
        id="preview-nav-link"
        href="#contact"
        label="Book a call"
        ariaLabel="Book a call"
        variant="nav"
        textSize="l2"
        tone="on-color"
      />
    </div>
  );
}
