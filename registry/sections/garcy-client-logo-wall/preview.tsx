"use client";

import { GarcyClientLogoWall } from "./component";
import { DEMO_LOGOS } from "./demo-logos";

export default function GarcyClientLogoWallPreview() {
  return (
    <>
      <div style={{ position: "fixed", inset: 0, background: "var(--rk-paper)" }} />
      <GarcyClientLogoWall logos={DEMO_LOGOS} ariaLabel="Selected studio clients" stage={true} engine={true} />
    </>
  );
}
