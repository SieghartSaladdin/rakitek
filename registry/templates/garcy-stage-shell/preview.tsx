"use client";

import { GarcyStageShell } from "./component";

export default function GarcyStageShellPreview() {
  return (
    <>
      <div
        aria-hidden="true"
        style={{ position: "fixed", inset: 0, background: "var(--rk-paper)" }}
      />
      <GarcyStageShell
        phase="next"
        ariaLabel="Studio stage"
        engine={true}
        chrome={null}
        overlays={null}
      >
        <section
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
            color: "var(--rk-fg-muted)",
            font: "500 14px/1 var(--rk-font-body)",
          }}
        >
          Move the pointer: the stage keeps a soft spotlight under the cursor.
        </section>
      </GarcyStageShell>
    </>
  );
}
