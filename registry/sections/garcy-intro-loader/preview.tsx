"use client";

import { GarcyIntroLoader } from "./component";

export default function GarcyIntroLoaderPreview() {
  return (
    <GarcyIntroLoader
      id="intro"
      layout="standalone"
      imageSrc="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80&auto=format&fit=crop"
      imageAlt=""
      focal={0.5}
      introLines={["A brand that feels like you.", "Something people stop for, mid-scroll and mid-street.", "That is what you are after."]}
      showIntro={true}
      sinceLabel="Joy through design since 2008"
      showSince={true}
      wordmark="northwind*studio"
      wordmarkLabel="Northwind Studio"
      statusLabel="Getting things ready"
      primaryLabel="Enter studio"
      primaryNotes={["cookies on", "sound on"]}
      primaryAriaLabel="Enter the studio with cookies and sound"
      secondaryLabel="Enter without cookies"
      showSecondary={true}
      onEnter={() => undefined}
      minLoadMs={1600}
    />
  );
}
