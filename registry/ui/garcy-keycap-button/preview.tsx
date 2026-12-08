"use client";

import { GarcyKeycapButton } from "./component";

export default function GarcyKeycapButtonPreview() {
  return (
    <div style={{ display: "flex", gap: 8, justifyContent: "center", padding: 48, borderRadius: 20, background: "linear-gradient(145deg, var(--rk-surface-elevated) 4%, var(--rk-bg) 91%)" }}>
      <GarcyKeycapButton variant="accent" glyph="smile" ariaLabel="Open studio navigation" onClick={() => undefined} />
      <GarcyKeycapButton variant="shortcut" keyLabel="K" modifier="auto" ctrlLabel="ctrl" ariaLabel="Open search" pixelHover={true} />
      <GarcyKeycapButton variant="icon" glyph="mail" ariaLabel="Contact the studio" href="#contact" />
      <GarcyKeycapButton variant="escape" keyLabel="esc" ariaLabel="Close dialog" disabled={false} className="" />
    </div>
  );
}
