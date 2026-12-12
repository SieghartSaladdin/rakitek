"use client";

import { ICONS } from "./assets";
import { GarcyStudioFinale } from "./component";
import { DEMO_GALLERY } from "./demo-gallery";

const u = (id: string) => `https://images.unsplash.com/${id}?w=600&q=75&auto=format&fit=crop`;

export default function GarcyStudioFinalePreview() {
  return (
    <>
      <div style={{ position: "fixed", inset: 0, background: "var(--rk-paper)" }} />
      <GarcyStudioFinale
        id="studio"
        copy={[
          "You have seen what bold looks like. You know the difference between a brand that fits and one that defines. We build for people who refuse to be forgettable, who want something they are proud of before it even launches and that stays above the average.",
          "If that’s you, let’s make it.",
        ]}
        titleLines={["The safest thing", "you can do now", "is be *unmistakable.*"]}
        mark={{ src: ICONS.mark, alt: "Joy through design" }}
        name="varsa.studio"
        address={["Harbour Street 12", "10115 Berlin", "VAT: DE000000000"]}
        copyright="© 2026 varsa.studio"
        email="hello@varsa.studio"
        team={[
          { image: u("photo-1494790108377-be9c29b29330"), alt: "Mira Lang", role: "Studio Manager", name: "Mira Lang" },
          { image: u("photo-1497366216548-37526070297c"), alt: "Inside the studio" },
          { image: u("photo-1507003211169-0a1dd7228f2d"), alt: "Jonas Berg", role: "Managing Director", name: "Jonas Berg", profileHref: "#studio" },
          { image: u("photo-1500648767791-00dcc994a43e"), alt: "Theo Marin", role: "Lead Designer", name: "Theo Marin" },
          { image: u("photo-1524758631624-e2822e304c36"), alt: "Studio terrace" },
        ]}
        gallery={DEMO_GALLERY}
        studioPhotoAlt="Life at the studio"
        ariaLabel="Let’s make it"
        teamLabel="Meet the studio. Swipe or use arrow keys."
        stage={true}
        engine={true}
      />
    </>
  );
}
