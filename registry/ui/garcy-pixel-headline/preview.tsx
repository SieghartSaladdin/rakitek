"use client";

import { GarcyPixelHeadline } from "./component";

export default function GarcyPixelHeadlinePreview() {
  return (
    <div style={{ display: "grid", placeItems: "center", height: 320, borderRadius: 20, background: "var(--rk-bg)" }}>
      <GarcyPixelHeadline
        as="h2"
        id="moment-title"
        lines={["We design", { insert: "for", after: "that moment." }]}
        width={230}
        insertWidth={34}
        reveal="mount"
        delayMs={300}
        durationMs={1900}
        holdMs={1500}
        replayOnHover={true}
        ariaLabel="We design for that moment."
        className=""
      />
    </div>
  );
}
