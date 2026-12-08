"use client";

import { GarcyGlassButton } from "./component";

export default function GarcyGlassButtonPreview() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", padding: 48, borderRadius: 20, background: "linear-gradient(145deg, var(--rk-surface-elevated) 4%, var(--rk-bg) 91%)" }}>
      <GarcyGlassButton label="Back" tone="smoke" icon="arrow-left" iconPosition="start" href="#work" pixelHover={true} />
      <GarcyGlassButton label="Continue" tone="mist" icon="arrow-right" iconPosition="end" onClick={() => undefined} pixelHover={true} />
      <GarcyGlassButton label="Book a call" tone="ghost" icon="calendar" iconPosition="end" href="#call" target="_blank" />
      <GarcyGlassButton label="Continue" tone="frost" icon="arrow-right" keyHint="Enter" type="submit" disabled={false} ariaLabel="Continue to the next step" />
      <GarcyGlassButton label="Back to top" tone="veil" icon="none" className="" />
    </div>
  );
}
