"use client";

import { ICONS } from "./assets";
import { GarcySiteChrome } from "./component";

export default function GarcySiteChromePreview() {
  return (
    <>
      <div style={{ position: "fixed", inset: 0, background: "var(--rk-paper)" }} />
      <GarcySiteChrome
        id="site-chrome"
        logo={{ src: ICONS.logo, label: "varsa studio, replay intro", href: "#" }}
        onMenu={() => undefined}
        onSearch={() => undefined}
        onContact={() => undefined}
        menuLabel="Studio navigation"
        searchLabel="Open studio search"
        contactLabel="Contact the studio"
        music={{ title: "the studio soundtrack" }}
        podcast={{ title: "the studio podcast" }}
        audioLabel="Audio controls"
        sinceLabel="Joy through design since 2008"
        motionLabels={{ pause: "Pause motion", resume: "Resume motion" }}
        onMotionChange={() => undefined}
        stage={true}
        engine={true}
      />
    </>
  );
}
