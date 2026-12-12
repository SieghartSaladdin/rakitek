"use client";

import { ICONS } from "./assets";
import { GarcyKeycapButton } from "./component";

export default function GarcyKeycapButtonPreview() {
  return (
    <div style={{ display: "flex", gap: 8, justifyContent: "center", padding: 48, borderRadius: 20, background: "var(--rk-bg)" }}>
      <GarcyKeycapButton variant="menu" ariaLabel="Studio navigation" imageSrc={ICONS.profile} onClick={() => undefined} disabled={false} engine={true} />
      <GarcyKeycapButton variant="search" ariaLabel="Open studio search" onClick={() => undefined} disabled={false} engine={true} />
      <GarcyKeycapButton variant="contact" ariaLabel="Contact the studio" onClick={() => undefined} disabled={false} engine={true} />
    </div>
  );
}
