"use client";

import { GarcyPixelHeadline } from "./component";

export default function GarcyPixelHeadlinePreview() {
  return (
    <div style={{ borderRadius: 20, overflow: "hidden", background: "var(--rk-void)" }}>
      <GarcyPixelHeadline first="We design" insert="for" last="that moment." delayMs={1300} height={320} engine={true} onComplete={() => undefined} />
    </div>
  );
}
