"use client";

import React, { useState } from "react";
import { EraSanctuaryTemplate } from "@registry/templates/era-sanctuary-template/component";
import { EraHeaderChrome } from "@registry/sections/era-header-chrome/component";
import { EraHero } from "@registry/sections/era-hero/component";
import { EraBenefitsSlider } from "@registry/sections/era-benefits-slider/component";
import { EraQuoteBanner } from "@registry/sections/era-quote-banner/component";
import { EraApartmentTypes } from "@registry/sections/era-apartment-types/component";
import { EraAmenitiesShowcase } from "@registry/sections/era-amenities-showcase/component";
import { EraProjectFacts } from "@registry/sections/era-project-facts/component";
import { EraSeaViewsCta } from "@registry/sections/era-sea-views-cta/component";
import { EraFooter } from "@registry/sections/era-footer/component";
import { EraBookCallModal } from "@registry/ui/era-book-call-modal/component";
import { ERA_SANCTUARY_DEMO_DATA, type EraSanctuaryDemoData } from "./demo-data";

export interface EraSanctuaryDemoPageProps {
  data?: EraSanctuaryDemoData;
}

export function EraSanctuaryDemoPage({
  data = ERA_SANCTUARY_DEMO_DATA,
}: EraSanctuaryDemoPageProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <EraSanctuaryTemplate
      chrome={
        <EraHeaderChrome
          tone="on-color"
          badgeText={data.badgeText}
          primaryLinkLines={data.primaryLinkLines}
          primaryLinkHref="#residences"
          secondaryLinks={[
            { label: "Book a call", href: "#book-call", onClick: () => setModalOpen(true) },
            { label: "Contact", href: "#footer" },
          ]}
        />
      }
      hero={
        <EraHero
          id="hero"
          titleLines={data.hero.titleLines}
          scriptLocation={data.hero.scriptLocation}
          subtitleLeft={data.hero.subtitleLeft}
          subtitleRight={data.hero.subtitleRight}
          ctaLabel={data.hero.ctaLabel}
          ctaHref="#residences"
          dayImage={data.hero.dayImage}
          nightImage={data.hero.nightImage}
          pins={data.hero.pins}
        />
      }
      sections={
        <>
          <EraBenefitsSlider id="benefits" slides={data.benefits} />

          <EraQuoteBanner
            id="quote"
            quote={data.quote.text}
            author={data.quote.author}
            role={data.quote.role}
            imageSrc={data.quote.imageSrc}
          />

          <EraApartmentTypes id="residences" slides={data.residenceTypes} />

          <EraAmenitiesShowcase
            id="amenities"
            items={data.amenities}
            onCtaClick={() => setModalOpen(true)}
          />

          <EraProjectFacts id="facts" eyebrow={data.factsEyebrow} items={data.facts} />

          <EraSeaViewsCta
            id="sea-views"
            description={data.cta.description}
            titleLines={data.cta.titleLines}
            subtitle={data.cta.subtitle}
            ctaLabel={data.cta.ctaLabel}
            ctaHref="#residences"
            imageSrc={data.cta.imageSrc}
          />
        </>
      }
      footer={
        <EraFooter
          id="footer"
          phoneDisplay={data.footer.phoneDisplay}
          phoneHref={data.footer.phoneHref}
          officeLabel={data.footer.officeLabel}
          officeAddress={data.footer.officeAddress}
          brandName={data.footer.brandName}
          copyrightText={data.footer.copyrightText}
          creditPrefix={data.footer.creditPrefix}
          creditName={data.footer.creditName}
        />
      }
      modal={<EraBookCallModal open={modalOpen} onClose={() => setModalOpen(false)} />}
    />
  );
}
