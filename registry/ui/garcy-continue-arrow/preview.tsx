"use client";

import { GarcyContinueArrow } from "./component";

export default function GarcyContinueArrowPreview() {
  return (
    <div style={{ position: "relative", height: 260, borderRadius: 20, overflow: "hidden", background: "linear-gradient(145deg, var(--rk-surface-elevated) 4%, var(--rk-bg) 91%)" }}>
      <GarcyContinueArrow label="Continue to final screen" available={true} placement="story" onClick={() => undefined} engine={true} />
    </div>
  );
}
