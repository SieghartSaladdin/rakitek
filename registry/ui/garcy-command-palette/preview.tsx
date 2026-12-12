"use client";

import { ICONS } from "./assets";
import { GarcyCommandPalette } from "./component";
import { DEMO_MENU } from "./configure";

export default function GarcyCommandPalettePreview() {
  return (
    <div style={{ position: "fixed", inset: 4, borderRadius: 20, overflow: "hidden", background: "linear-gradient(145deg, var(--rk-surface-elevated) 4%, var(--rk-bg) 91%)" }}>
      <GarcyCommandPalette
        data={DEMO_MENU}
        defaultOpen={true}
        onNavigate={() => true}
        logo={{ src: ICONS.logo, label: "varsa studio", href: "#" }}
        menuLabel="Open studio search"
        searchLabel="Open studio search"
        contactLabel="Contact the studio"
        engine={true}
      />
    </div>
  );
}
