"use client";

import { GarcyGlassButton } from "./component";

export default function GarcyGlassButtonPreview() {
  return (
    <div style={{ position: "relative", height: 320, borderRadius: 20, overflow: "hidden", background: "linear-gradient(145deg, var(--rk-surface-elevated) 4%, var(--rk-bg) 91%)" }}>
      <GarcyGlassButton backLabel="Back" nextLabel="Continue" onBack={() => undefined} onNext={() => undefined} navLabel="Project gallery navigation" engine={true} />
    </div>
  );
}
