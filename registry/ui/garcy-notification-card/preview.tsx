"use client";

import { GarcyNotificationCard } from "./component";

export default function GarcyNotificationCardPreview() {
  return (
    <ol style={{ display: "grid", placeItems: "center", gap: 16, margin: 0, padding: 56, listStyle: "none", borderRadius: 20, background: "linear-gradient(145deg, var(--rk-surface-elevated) 4%, var(--rk-bg) 91%)" }}>
      <GarcyNotificationCard
        as="li"
        sender="An old colleague"
        message="A friend just sent me your site."
        timestamp="now"
        avatarSrc="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80&auto=format&fit=crop"
        avatarAlt=""
        depth={0}
        expanded={false}
        className=""
      />
      <GarcyNotificationCard as="li" sender="A former client" message="Who designed this? I need their number." depth={1} expanded={false} style={{ opacity: 0.9 }} />
    </ol>
  );
}
