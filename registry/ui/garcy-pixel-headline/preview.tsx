"use client";

import { GarcyPixelHeadline } from "./component";

export default function GarcyPixelHeadlinePreview() {
  return (
    <div style={{ position: "relative", height: 320, borderRadius: 20, overflow: "hidden", background: "var(--rk-void)" }}>
      <GarcyPixelHeadline first="We design" insert="for" last="that moment." delayMs={1300} engine={true} onComplete={() => undefined} />
    </div>
  );
}
