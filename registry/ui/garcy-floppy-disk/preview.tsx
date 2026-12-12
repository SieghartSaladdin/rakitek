"use client";

import { ICONS } from "./assets";
import { GarcyFloppyDisk } from "./component";

export default function GarcyFloppyDiskPreview() {
  return (
    <div style={{ position: "relative", height: 640, borderRadius: 20, overflow: "hidden", background: "linear-gradient(145deg, var(--rk-surface-elevated) 0%, var(--rk-bg) 100%)", color: "color-mix(in srgb, var(--rk-fg) 85.49%, var(--rk-void))" }}>
      <GarcyFloppyDisk
        logoSrc={ICONS.logo}
        letter="n"
        edition={["JOY THROUGH DESIGN", "STUDIO ARCHIVE / 01"]}
        serial="NW-2026"
        rotateLabel="Drag to rotate floppy"
        caption={["more discs coming soon", "Drag to rotate"]}
        engine={true}
        hidden={false}
      />
    </div>
  );
}
