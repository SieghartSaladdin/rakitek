"use client";

import { ICONS } from "./assets";
import { GarcyIntroLoader } from "./component";

export default function GarcyIntroLoaderPreview() {
  return (
    <>
      <div style={{ position: "fixed", inset: 0, background: "var(--rk-paper)" }} />
      <GarcyIntroLoader
        id="intro"
        imageSrc="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=75&auto=format&fit=crop"
        introLines={["A brand that feels like you.", "Something people stop for, mid-scroll and mid-street.", "That is what you are after."]}
        sinceLabel="Joy through design since 2008"
        logo={{ src: ICONS.wordmark, label: "varsa studio" }}
        statusLabel="Getting things ready"
        enterLabel="Enter studio"
        enterNotes={["cookies on", "sound on"]}
        enterAriaLabel="Enter studio with cookies and sound"
        secondaryLabel="Enter without cookies"
        preload={[]}
        ariaLabel="Welcome to the studio"
        stage={true}
        engine={true}
        onEnter={() => undefined}
      />
    </>
  );
}
