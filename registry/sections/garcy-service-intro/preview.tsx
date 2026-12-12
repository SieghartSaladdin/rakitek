"use client";

import { GarcyServiceIntro } from "./component";
import { DEMO_LOGOS } from "./demo-logos";

export default function GarcyServiceIntroPreview() {
  return (
    <>
      <div style={{ position: "fixed", inset: 0, background: "var(--rk-paper)" }} />
      <GarcyServiceIntro
        id="service"
        eyebrow="Brand identity & packaging design · Berlin / Worldwide"
        intro={"Your brand should be recognisable before anyone reads its name.\n\nWe help new businesses find their visual voice and established brands move forward without losing what makes them valuable. From the first mark to the packaging, website and everyday communication, we build a system that belongs to you.\n\nWe are an independent design studio working across brand strategy, visual identity and packaging. Our starting point is your business, your audience and the difference you need people to notice."}
        headline={{ before: "Branding for those who", insert: "don’t", after: "want to play it safe." }}
        logos={DEMO_LOGOS}
        showLogos={true}
        logosLabel="Selected studio clients"
        stage={true}
        engine={true}
      />
    </>
  );
}
