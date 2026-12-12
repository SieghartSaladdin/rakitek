"use client";

import { GarcyNotificationStack } from "./component";
import { DEMO_MESSAGES, DEMO_PORTRAITS, DEMO_REEL_POSTER } from "./demo-messages";

export default function GarcyNotificationStackPreview() {
  return (
    <>
      <div style={{ position: "fixed", inset: 0, background: "var(--rk-paper)" }} />
      <GarcyNotificationStack
        id="messages"
        messages={DEMO_MESSAGES}
        portraits={DEMO_PORTRAITS}
        videoSrc={undefined}
        posterSrc={DEMO_REEL_POSTER}
        title="Brands people text each other about."
        continueLabel="Continue to our work"
        listLabel="Messages"
        stage={true}
        engine={true}
        onContinue={undefined}
      />
    </>
  );
}
