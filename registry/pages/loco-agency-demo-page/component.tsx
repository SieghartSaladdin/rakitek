"use client";

import { LocoEditorialShell } from "@registry/templates/loco-editorial-shell/component";
import { LocoBlendHeader } from "@registry/sections/loco-blend-header/component";
import { LocoHeroStage } from "@registry/sections/loco-hero-stage/component";
import { LocoTrophySpotlight } from "@registry/sections/loco-trophy-spotlight/component";
import { LocoFeaturedIndex } from "@registry/sections/loco-featured-index/component";
import { LocoTeamManifesto } from "@registry/sections/loco-team-manifesto/component";
import { LocoExtrasDirectory } from "@registry/sections/loco-extras-directory/component";
import { LocoEditorialFooter } from "@registry/sections/loco-editorial-footer/component";
import { LOCO_AGENCY_DEMO_DATA, type LocoAgencyDemoData } from "./demo-data";

export interface LocoAgencyDemoPageProps {
  id?: string;
  data?: LocoAgencyDemoData;
}

export function LocoAgencyDemoPage({
  id = "top",
  data = LOCO_AGENCY_DEMO_DATA,
}: LocoAgencyDemoPageProps) {
  return (
    <LocoEditorialShell
      id={id}
      renderHeader={({ overHero, hiddenOnScroll }) => (
        <LocoBlendHeader
          id="site-header"
          {...data.header}
          blendOverHero={overHero}
          hiddenOnScroll={hiddenOnScroll}
        />
      )}
      hero={<LocoHeroStage id="hero" {...data.hero} />}
      footer={<LocoEditorialFooter id="footer" {...data.footer} />}
    >
      <LocoTrophySpotlight id="spotlight" {...data.spotlight} />
      <LocoFeaturedIndex id="featured-work" {...data.featured} />
      <LocoTeamManifesto id="team-manifesto" {...data.manifesto} />
      <LocoExtrasDirectory id="extras" {...data.extras} />
    </LocoEditorialShell>
  );
}
