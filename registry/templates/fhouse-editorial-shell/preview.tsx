"use client";

import { FhouseEditorialShell } from "./component";

export default function FhouseEditorialShellPreview() {
  return (
    <FhouseEditorialShell
      id="preview-shell"
      skipLabel="Skip to main content"
      mainId="preview-main"
      header={
        <div
          style={{
            padding: "16px 24px",
            borderBottom: "1px solid var(--rk-border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "var(--rk-fg)",
          }}
        >
          <strong>Header Slot</strong>
          <span>Floating Glass Nav + Dual CTAs</span>
        </div>
      }
      footer={
        <div
          style={{
            padding: "24px",
            borderTop: "1px solid var(--rk-border)",
            color: "var(--rk-fg)",
          }}
        >
          Footer Slot
        </div>
      }
    >
      <div style={{ padding: "80px 24px", textAlign: "center", color: "var(--rk-fg)" }}>
        <p style={{ margin: 0, fontSize: "24px", fontWeight: 700 }}>Main Content Stack</p>
        <p style={{ margin: "8px 0 0", color: "var(--rk-fg-muted)" }}>
          Full-bleed architectural sections inherit the 1.111vw fluid unit.
        </p>
      </div>
    </FhouseEditorialShell>
  );
}
