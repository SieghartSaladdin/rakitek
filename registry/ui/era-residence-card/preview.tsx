"use client";

import { EraResidenceCard } from "./component";

export default function EraResidenceCardPreview() {
  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--rk-bg)",
        padding: "48px 24px",
      }}
    >
      <div style={{ width: "min(440px, 100%)" }}>
        <EraResidenceCard
          id="preview-residence-card"
          href="#unit-111"
          typeLabel="Garden Residence"
          completionLabel="Q4 2026"
          unitHeading="No. 111"
          locationMeta="Block A · Floor 1"
          primarySpec="3 bed / 184 m2"
          secondarySpec="+ 42 m2 terrace"
          imageAlt="Garden Residence Unit 111 floor plan"
          ariaLabel="Garden Residence Unit 111"
          showDecorFrame={true}
        />
      </div>
    </div>
  );
}
