"use client";

import { GarcyNotificationStack } from "./component";

const face = (id: string) => `https://images.unsplash.com/${id}?w=200&h=200&q=80&auto=format&fit=crop`;

export default function GarcyNotificationStackPreview() {
  return (
    <GarcyNotificationStack
      id="messages"
      layout="standalone"
      title="Brands people text each other about."
      messages={[
        { sender: "A familiar stranger", text: "Hey, who made your brand?", avatarSrc: face("photo-1544005313-94ddf0286df2") },
        { sender: "The one who left you on read", text: "Your site is great. Which studio is that?", avatarSrc: face("photo-1506794778202-cad84cf45f1d") },
        { sender: "Your old boss", text: "A friend recommended your site to me.", avatarSrc: face("photo-1438761681033-6461ffad8d80") },
        { sender: "The one who said no", text: "A friend just sent me your site.", avatarSrc: face("photo-1500648767791-00dcc994a43e"), timestamp: "now" },
      ]}
      videoSrc=""
      posterSrc="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1920&q=80&auto=format&fit=crop"
      start="mount"
      firstDelayMs={600}
      intervalMs={900}
      cardGap={12}
      arrivingLabel="Notifications arriving"
      readyLabel="Continue. Hover or focus to fan out the messages."
      continueLabel="Continue to our work"
      showContinue={true}
      onContinue={() => undefined}
    />
  );
}
