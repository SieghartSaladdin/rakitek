"use client";

import { FhouseClientsCoverage } from "./component";
import { DEFAULT_COVERAGE_REGIONS } from "./default-regions";

export default function FhouseClientsCoveragePreview() {
  return (
    <FhouseClientsCoverage
      id="preview-clients-coverage"
      brandWord="Keystone"
      brandMark="®"
      leadSuffix="merges expert insight with"
      leadBody="modern analytics to redefine investment property financing, making it smarter, faster, and more efficient."
      subheadTitle="Why They Chose Us"
      subheadBody="By combining deep industry expertise with modern underwriting technology, our experienced lending team provides clear guidance, fast execution, and a direct path to securing your property financing."
      testimonials={[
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
      ]}
      showThreeEmblem={true}
      showCoverageGrid={true}
      coverageLeadSuffix="finances across"
      coverageLineOne="the United States except"
      coverageLineTwo="AZ, ND, NV, SD and WY"
      coverageRegions={DEFAULT_COVERAGE_REGIONS}
    />
  );
}
