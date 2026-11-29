"use client";

import { useId } from "react";
import { FhouseQuoteCard, type FhouseQuoteVariant } from "@registry/ui/fhouse-quote-card/component";
import { DEFAULT_COVERAGE_REGIONS, type FhouseCoverageRegion } from "./default-regions";
import { ThreeEmblem } from "./ThreeEmblem";
import styles from "./styles.module.css";

export interface FhouseClientQuote {
  quoteLines: string[];
  author: string;
  role: string;
  variant: FhouseQuoteVariant;
}

export interface FhouseClientsCoverageProps {
  id?: string;
  brandWord?: string;
  brandMark?: string;
  leadSuffix?: string;
  leadBody?: string;
  subheadTitle?: string;
  subheadBody?: string;
  testimonials?: [
    FhouseClientQuote,
    FhouseClientQuote,
    FhouseClientQuote,
    FhouseClientQuote,
    FhouseClientQuote,
  ];
  showThreeEmblem?: boolean;
  showCoverageGrid?: boolean;
  coverageLeadSuffix?: string;
  coverageLineOne?: string;
  coverageLineTwo?: string;
  coverageRegions?: FhouseCoverageRegion[];
}

const DEFAULT_TESTIMONIALS: [
  FhouseClientQuote,
  FhouseClientQuote,
  FhouseClientQuote,
  FhouseClientQuote,
  FhouseClientQuote,
] = [
  {
    quoteLines: ["The only lender out", "there that levels the", "playing field with", "cash buyers."],
    author: "Steven B.",
    role: "Real Estate Investor",
    variant: "blue",
  },
  {
    quoteLines: ["Keystone's team", "always ensures", "smooth and", "efficient closings."],
    author: "Michael P.",
    role: "Paralegal",
    variant: "dark",
  },
  {
    quoteLines: ["I work with Keystone", "for the right guidance", "to scale my business", "and navigate any real", "estate market."],
    author: "Michelle R.",
    role: "Custom Home Builder",
    variant: "blur",
  },
  {
    quoteLines: ["It's Keystone... and then", "everyone else", "#IYKYK"],
    author: "Kate S.",
    role: "Real Estate Investor",
    variant: "purple",
  },
  {
    quoteLines: ["Keystone makes", "financing effortless.", "So knowledgeable", "and easy to work with."],
    author: "James F.",
    role: "Real Estate Investor",
    variant: "grey",
  },
];

export function FhouseClientsCoverage({
  id,
  brandWord = "Keystone",
  brandMark = "®",
  leadSuffix = "merges expert insight with",
  leadBody = "modern analytics to redefine investment property financing, making it smarter, faster, and more efficient.",
  subheadTitle = "Why They Chose Us",
  subheadBody = "By combining deep industry expertise with modern underwriting technology, our experienced lending team provides clear guidance, fast execution, and a direct path to securing your property financing.",
  testimonials = DEFAULT_TESTIMONIALS,
  showThreeEmblem = true,
  showCoverageGrid = true,
  coverageLeadSuffix = "finances across",
  coverageLineOne = "the United States except",
  coverageLineTwo = "AZ, ND, NV, SD and WY",
  coverageRegions = DEFAULT_COVERAGE_REGIONS,
}: FhouseClientsCoverageProps) {
  const triggerId = useId();
  const [t1, t2, t3, t4, t5] = testimonials;

  return (
    <div id={id} className={styles.wrapper}>
      <section className={styles.section}>
        <div className={styles.leadContainer}>
          <div className={styles.brandRow}>
            <div className={styles.registeredFlex}>
              <p className={`${styles.heading3} ${styles.heading3Bold}`}>{brandWord}</p>
              {brandMark && <span className={styles.trademark}>{brandMark}</span>}
            </div>
            <p className={styles.heading3}>{leadSuffix}</p>
          </div>
          <p className={styles.heading3}>{leadBody}</p>
        </div>

        <div className={styles.subheadWrap}>
          <div className={styles.subheadGrid}>
            <div className={styles.subheadFlex}>
              <p className={`${styles.bodyCopy} ${styles.bodyBold}`}>{subheadTitle}</p>
              <p className={styles.bodyCopy}>{subheadBody}</p>
            </div>
          </div>
        </div>

        <div className={styles.quotesContainer}>
          <div id={triggerId} className={styles.quotesGrid}>
            <FhouseQuoteCard {...t1} />
            {showThreeEmblem ? <ThreeEmblem triggerId={triggerId} /> : <div className={styles.spacer} />}
            <FhouseQuoteCard {...t2} />
            <div className={styles.spacer} />
            <FhouseQuoteCard {...t3} />
            <FhouseQuoteCard {...t4} />
            <div className={styles.spacer} />
            <FhouseQuoteCard {...t5} />

            {showCoverageGrid && (
              <div className={styles.statesSection}>
                <div className={styles.statesHead}>
                  <div className={styles.brandRow}>
                    <div className={styles.registeredFlex}>
                      <p className={`${styles.heading3} ${styles.heading3Bold}`}>{brandWord}</p>
                      {brandMark && <span className={styles.trademark}>{brandMark}</span>}
                    </div>
                    <p className={styles.heading3}>{coverageLeadSuffix}</p>
                  </div>
                  <p className={`${styles.heading3} ${styles.heading3Center}`}>
                    {coverageLineOne}
                    <br />
                    {coverageLineTwo}
                  </p>
                </div>

                <div className={styles.statesGrid}>
                  {coverageRegions.map((region) => (
                    <div
                      key={region.code}
                      className={`${styles.stateTile}${region.excluded ? ` ${styles.stateExcluded}` : ""}`}
                    >
                      <p className={styles.stateTitle}>{region.name}</p>
                      <div className={styles.stateBadge} aria-hidden="true">
                        {region.code}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
