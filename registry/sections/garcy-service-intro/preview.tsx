"use client";

import { GarcyServiceIntro } from "./component";

export default function GarcyServiceIntroPreview() {
  return (
    <GarcyServiceIntro
      id="service-intro"
      eyebrow={"Brand identity & packaging design · Berlin / Worldwide"}
      lead={"Your brand should be recognisable before anyone reads its name.\n\nWe help new businesses find their visual voice and established brands move forward without losing what makes them valuable. From the first mark to the packaging, website and daily communication, we build a system that belongs to you and your team.\n\nNorthwind is an independent design studio in Berlin, working across brand strategy, visual identity and packaging. Our starting point is your business, your audience and the difference you need people to notice first."}
      headline={"Branding for those who *don’t* want to play it safe."}
      headingLevel="h1"
      reveal={true}
    />
  );
}
