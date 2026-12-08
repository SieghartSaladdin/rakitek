"use client";

import { useEffect, useState } from "react";
import { GarcyContinueArrow } from "./component";

export default function GarcyContinueArrowPreview() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 400);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <div style={{ display: "grid", placeItems: "center", height: 220, borderRadius: 20, background: "linear-gradient(145deg, var(--rk-surface-elevated) 4%, var(--rk-bg) 91%)" }}>
      <GarcyContinueArrow ready={ready} ariaLabel="Continue to the next section" glyph={"↓"} motion="float" onClick={() => undefined} className="" />
    </div>
  );
}
