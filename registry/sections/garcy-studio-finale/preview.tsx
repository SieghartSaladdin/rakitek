"use client";

import { GarcyStudioFinale } from "./component";

const photo = (id: string) => `https://images.unsplash.com/${id}?w=600&q=80&auto=format&fit=crop`;

export default function GarcyStudioFinalePreview() {
  return (
    <GarcyStudioFinale
      id="studio"
      layout="standalone"
      ariaLabel="Let’s make it"
      copy={[
        "You have seen what bold looks like. You know the difference between a brand that fits and one that defines. We build for people who refuse to be forgettable, who want something they are proud of before it even launches and that stays above the average.",
        "If that’s you, let’s make it.",
      ]}
      titleLines={["The safest thing", "you can do now", "is be *unmistakable.*"]}
      markText="Joy through design"
      markGlyph="*"
      markLabel="Joy through design"
      showMark={true}
      studioName="northwind.studio"
      addressLines={["Harbour Street 12", "10115 Berlin", "VAT: DE000000000"]}
      copyright={"© 2026 northwind.studio"}
      showTeam={true}
      teamLabel="Meet the studio. Swipe or use arrow keys."
      team={[
        { imageSrc: photo("photo-1494790108377-be9c29b29330"), alt: "Mira Lang", role: "Studio Manager", name: "Mira Lang", email: "hello@northwind.studio" },
        { imageSrc: photo("photo-1497366216548-37526070297c"), alt: "Inside the studio" },
        { imageSrc: photo("photo-1507003211169-0a1dd7228f2d"), alt: "Jonas Berg", role: "Managing Director", name: "Jonas Berg", href: "#jonas", email: "hello@northwind.studio" },
        { imageSrc: photo("photo-1500648767791-00dcc994a43e"), alt: "Theo Marin", role: "Lead Designer", name: "Theo Marin", email: "hello@northwind.studio" },
        { imageSrc: photo("photo-1524758631624-e2822e304c36"), alt: "Studio terrace" },
      ]}
    />
  );
}
