import type { CSSProperties } from "react";
import { GarcyStageShell } from "./component";

const block = (label: string): CSSProperties => ({ position: "absolute", display: "grid", placeItems: "center", font: "400 10px var(--rk-font-mono)", textTransform: "uppercase", color: "var(--rk-fg-muted)", border: "1px dashed var(--rk-border)", borderRadius: 12, ...(label === "scene" ? { inset: 24 } : {}) });

export default function GarcyStageShellPreview() {
  return (
    <GarcyStageShell
      mode="stage"
      mainId="content"
      skipLinkLabel="Skip to content"
      ariaLabel="Studio"
      chrome={
        <>
          <div style={{ ...block("chrome"), top: 12, left: 16, width: 120, height: 44 }}>logo</div>
          <div style={{ ...block("chrome"), top: 12, right: 12, width: 160, height: 53 }}>command bar</div>
          <div style={{ ...block("chrome"), right: 12, bottom: 12, width: 191, height: 55 }}>audio dock</div>
        </>
      }
      overlays={null}
    >
      <section style={{ position: "absolute", inset: 0, background: "linear-gradient(145deg, var(--rk-surface-elevated) 4%, var(--rk-bg) 91%)" }}>
        <div style={block("scene")}>scene slot: stacked full-stage scenes</div>
      </section>
    </GarcyStageShell>
  );
}
