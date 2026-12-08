"use client";

import { GarcyPersonChip } from "./component";

export default function GarcyPersonChipPreview() {
  return (
    <div style={{ display: "flex", gap: 24, justifyContent: "center", alignItems: "center", padding: 48, borderRadius: 20, background: "linear-gradient(145deg, var(--rk-surface-elevated) 4%, var(--rk-bg) 91%)" }}>
      <GarcyPersonChip
        kind="avatar"
        name="Ana Kovac"
        role="Head of Marketing"
        company="Northwind"
        avatarSrc="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80&auto=format&fit=crop"
        avatarAlt=""
      />
      <GarcyPersonChip kind="play" name="Lukas Weber" role="CEO" company="Fieldnote Research" playLabel="Play Lukas Weber's testimonial" onPlay={() => undefined} className="" />
    </div>
  );
}
