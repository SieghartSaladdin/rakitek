"use client";

import { useState } from "react";
import { GarcyFloppyDisk } from "./component";

export default function GarcyFloppyDiskPreview() {
  const [hidden, setHidden] = useState(false);
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: 24, padding: 56, borderRadius: 20, background: "linear-gradient(145deg, var(--rk-surface-elevated) 4%, var(--rk-bg) 91%)" }}>
      <GarcyFloppyDisk
        tone="ink"
        labelTitle="northwind*studio"
        editionLines={["JOY THROUGH DESIGN", "STUDIO ARCHIVE / 01"]}
        serial="NW-2026"
        emboss="n*"
        etch={"HD · 1.44 MB"}
        draggable={true}
        hidden={hidden}
        scale={1}
        ariaLabel="Drag to rotate the archive disk"
        className=""
      />
      <button type="button" onClick={() => setHidden((v) => !v)} style={{ font: "500 11px var(--rk-font-body)", color: "var(--rk-fg)", background: "transparent", border: "1px solid var(--rk-border)", borderRadius: 999, padding: "8px 14px" }}>
        {hidden ? "Show disk" : "Dissolve disk"}
      </button>
    </div>
  );
}
