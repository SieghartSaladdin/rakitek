"use client";

import { GarcyCaseHero } from "./component";
import { DEMO_CASES } from "./demo-cases";

export default function GarcyCaseHeroPreview() {
  return (
    <>
      <div style={{ position: "fixed", inset: 0, background: "var(--rk-paper)" }} />
      <GarcyCaseHero id="case" project={DEMO_CASES[0]} regionLabel="Project details" backLabel="Back" backHref="#work" stage={true} bare={false} engine={true} onBack={undefined} />
    </>
  );
}
