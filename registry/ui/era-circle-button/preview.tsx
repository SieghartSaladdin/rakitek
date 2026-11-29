"use client";

import { EraCircleButton } from "./component";

export default function EraCircleButtonPreview() {
  return (
    <div
      style={{
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--rk-accent)",
        padding: "48px 24px",
      }}
    >
      <EraCircleButton
        id="preview-circle-btn"
        label="View available residences"
        href="#residences"
        ariaLabel="View available residences"
        tone="on-color"
        magneticStrength={25}
      />
    </div>
  );
}
