"use client";

import { EraSanctuaryTemplate } from "./component";

export default function EraSanctuaryTemplatePreview() {
  return (
    <EraSanctuaryTemplate
      id="preview-era-template"
      skipLinkLabel="Skip to content"
      mainId="era-preview-main"
      chrome={
        <div
          style={{
            padding: "20px 48px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid var(--rk-border)",
            background: "var(--rk-bg)",
          }}
        >
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" }}>
            Chrome Slot (Fixed Corner Emblem & Nav)
          </span>
          <span style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            era-sanctuary-template
          </span>
        </div>
      }
      hero={
        <div
          style={{
            minHeight: "48vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "var(--rk-accent)",
            color: "var(--rk-accent-fg)",
            fontFamily: "var(--rk-font-display)",
            fontSize: "48px",
            textTransform: "uppercase",
          }}
        >
          Hero Slot (Full-Bleed 100vh)
        </div>
      }
      sections={
        <div
          style={{
            minHeight: "30vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "var(--rk-surface)",
            color: "var(--rk-fg)",
            fontSize: "14px",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          Sections Slot (Full-Bleed Stacked Bands)
        </div>
      }
      footer={
        <div
          style={{
            minHeight: "18vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "var(--rk-accent)",
            color: "var(--rk-accent-fg)",
            fontSize: "12px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          Footer Slot
        </div>
      }
    />
  );
}
