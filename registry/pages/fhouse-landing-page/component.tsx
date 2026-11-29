"use client";

import { FhouseEditorialShell } from "@registry/templates/fhouse-editorial-shell/component";
import { FhouseNavbar, type FhouseNavbarProps } from "@registry/sections/fhouse-navbar/component";
import { FhouseHero, type FhouseHeroProps } from "@registry/sections/fhouse-hero/component";
import {
  FhouseAboutStats,
  type FhouseAboutStatsProps,
} from "@registry/sections/fhouse-about-stats/component";
import {
  FhouseOfferingTabs,
  type FhouseOfferingTabsProps,
} from "@registry/sections/fhouse-offering-tabs/component";
import {
  FhouseProgramsBanner,
  type FhouseProgramsBannerProps,
} from "@registry/sections/fhouse-programs-banner/component";
import {
  FhouseClientsCoverage,
  type FhouseClientsCoverageProps,
} from "@registry/sections/fhouse-clients-coverage/component";
import {
  FhouseApproachProcess,
  type FhouseApproachProcessProps,
} from "@registry/sections/fhouse-approach-process/component";
import {
  FhouseTechShowcase,
  type FhouseTechShowcaseProps,
} from "@registry/sections/fhouse-tech-showcase/component";
import { FhouseFooter, type FhouseFooterProps } from "@registry/sections/fhouse-footer/component";
import { DEMO_OFFERINGS } from "./demo-data";
import styles from "./styles.module.css";

export interface FhouseLandingPageProps {
  id?: string;
  navbar?: FhouseNavbarProps;
  hero?: FhouseHeroProps;
  about?: FhouseAboutStatsProps;
  offerings?: FhouseOfferingTabsProps[];
  programsBanner?: FhouseProgramsBannerProps;
  clients?: FhouseClientsCoverageProps;
  approachProcess?: FhouseApproachProcessProps;
  techShowcase?: FhouseTechShowcaseProps;
  footer?: FhouseFooterProps;
}

export function FhouseLandingPage({
  id = "home",
  navbar,
  hero,
  about,
  offerings = DEMO_OFFERINGS,
  programsBanner,
  clients,
  approachProcess,
  techShowcase,
  footer,
}: FhouseLandingPageProps) {
  return (
    <FhouseEditorialShell
      id={id}
      header={<FhouseNavbar {...navbar} />}
      footer={<FhouseFooter id="footer" {...footer} />}
    >
      <FhouseHero id="hero" {...hero} />
      <FhouseAboutStats id="about" {...about} />
      <div className={styles.offerStack}>
        {offerings.map((item) => (
          <FhouseOfferingTabs key={item.id ?? item.titleLines?.join("-")} {...item} />
        ))}
      </div>
      <FhouseProgramsBanner id="programs" {...programsBanner} />
      <FhouseClientsCoverage id="clients" {...clients} />
      <FhouseApproachProcess id="approach-wrap" processId="approach" {...approachProcess} />
      <FhouseTechShowcase id="tech" {...techShowcase} />
    </FhouseEditorialShell>
  );
}
