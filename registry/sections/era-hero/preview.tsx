"use client";

import { EraHero } from "./component";

export default function EraHeroPreview() {
  return (
    <EraHero
      id="hero"
      titleLines={["Solara", "Residence"]}
      scriptLocation="Sardinia"
      subtitleLeft="A place"
      subtitleRight="to return to"
      dayTabLabel="by day"
      nightTabLabel="by night"
      dayImage="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1800&q=80&auto=format&fit=crop"
      dayImageAlt="Mediterranean coastal residence in warm daylight"
      nightImage="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1800&q=80&auto=format&fit=crop"
      nightImageAlt="Mediterranean coastal residence illuminated at dusk"
      ctaLabel="View available residences"
      ctaHref="#residences"
      showModeTabs={true}
      showHotspots={true}
      showCta={true}
      pins={[
        {
          id: "stone-craft",
          title: "Crafted to Endure",
          description:
            "Natural limestone facades chosen for timeless character, weather resilience, and effortless longevity by the coast.",
          top: "62.5%",
          left: "57.5%",
        },
        {
          id: "natural-light",
          title: "Light & Flow",
          description:
            "Expansive terraces, rooftop solariums, and tall openings bring daylight deep into every living space.",
          top: "58.3%",
          left: "26.9%",
        },
        {
          id: "private-sanctuary",
          title: "Private Sanctuary",
          description:
            "Landscaped garden paths connect each residence directly, creating the calm feel of private coastal homes.",
          top: "73.2%",
          left: "76.6%",
          alignLeft: true,
        },
      ]}
    />
  );
}
