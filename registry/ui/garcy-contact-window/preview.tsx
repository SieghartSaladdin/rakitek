"use client";

import { GarcyContactWindow } from "./component";
import { DEMO_MENU } from "./configure";

export default function GarcyContactWindowPreview() {
  return (
    <div style={{ position: "fixed", inset: 4, borderRadius: 20, overflow: "hidden", background: "linear-gradient(145deg, var(--rk-surface-elevated) 4%, var(--rk-bg) 91%)" }}>
      <GarcyContactWindow data={DEMO_MENU} open={true} onClose={() => undefined} engine={true} />
    </div>
  );
}
