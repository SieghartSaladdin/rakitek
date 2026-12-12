"use client";

import { GarcyNotificationCard } from "./component";

const face = (id: string) => `https://images.unsplash.com/${id}?w=192&h=192&q=80&auto=format&fit=crop`;

export default function GarcyNotificationCardPreview() {
  return (
    <div style={{ position: "relative", height: 320, borderRadius: 20, overflow: "hidden", background: "linear-gradient(145deg, var(--rk-surface-elevated) 4%, var(--rk-bg) 91%)" }}>
      <GarcyNotificationCard
        listLabel="Messages"
        messages={[
          { sender: "A familiar stranger", text: "Hey, who made your brand?", avatarSrc: face("photo-1544005313-94ddf0286df2") },
          { sender: "The one who left you on read", text: "Your site is great. Which studio is that?", avatarSrc: face("photo-1506794778202-cad84cf45f1d") },
          { sender: "Your old boss", text: "A friend recommended your site to me.", avatarSrc: face("photo-1438761681033-6461ffad8d80") },
          { sender: "The one who said no", text: "A friend just sent me your site.", avatarSrc: face("photo-1500648767791-00dcc994a43e") },
        ]}
      />
    </div>
  );
}
