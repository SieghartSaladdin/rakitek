"use client";

import { GarcyCaseBlocks } from "./component";
import { DEMO_CASES } from "./demo-cases";

export default function GarcyCaseBlocksPreview() {
  return (
    <>
      <div style={{ position: "fixed", inset: 0, background: "var(--rk-paper)" }} />
      <GarcyCaseBlocks id="case-story" project={DEMO_CASES[0]} regionLabel="Project details" backLabel="Back" returnLabel="Back to projects" backHref="#work" creditsLabel="Credits" stage={true} bare={false} engine={true} onBack={undefined} />
    </>
  );
}
