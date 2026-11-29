"use client";

import { EraPillButton } from "./component";

export default function EraPillButtonPreview() {
  return (
    <div
      style={{
        minHeight: "40vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--rk-surface)",
        padding: "48px 24px",
      }}
    >
      <EraPillButton
        id="preview-pill-btn"
        label="Explore Ground + basement"
        href="#suites"
        ariaLabel="Explore Ground + basement"
        tone="on-light"
      />
    </div>
  );
}
