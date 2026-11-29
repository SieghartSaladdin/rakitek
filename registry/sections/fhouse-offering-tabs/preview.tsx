"use client";

import { FhouseOfferingTabs } from "./component";

export default function FhouseOfferingTabsPreview() {
  return (
    <FhouseOfferingTabs
      id="preview-offering-tabs"
      titleLines={["Rental", "Loans"]}
      tags={["Full Income", "Bank Statements", "DSCR"]}
      tagSeparator="/"
      backgroundImage="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=80"
      backgroundAlt="Row of residential townhouses against clear sky"
      tabListAriaLabel="Offering options"
      closeLabel="Close"
      tabs={[
        {
          id: "single-family",
          number: "01",
          tabLabelLines: ["Single", "family"],
          headingLines: ["Single", "family"],
          mobileRowTitle: "Single Family",
          categoryLines: ["1-4 Unit /", "Townhomes /", "Condos"],
          metrics: [
            { label: "Loan Amount", value: "$300,000 - $3,500,000" },
            { label: "Max Loan to Value", value: "80% LTV" },
            { label: "Term Length", value: "30 Year Fixed" },
            { label: "Additional", value: "Interest Only Option" },
          ],
        },
        {
          id: "short-term",
          number: "02",
          tabLabelLines: ["Short term", "rentals"],
          headingLines: ["Short", "Term", "Rentals"],
          mobileRowTitle: "Short Term Rentals",
          categoryLines: ["1-4 Unit /", "Townhomes /", "Condos"],
          metrics: [
            { label: "Loan Amount", value: "$300,000 - $3,500,000" },
            { label: "Max Loan to Value", value: "75% LTV" },
            { label: "Term Length", value: "30 Year Fixed" },
            { label: "Additional", value: "Interest Only Option" },
          ],
        },
        {
          id: "multi-family",
          number: "03",
          tabLabelLines: ["Multi", "family"],
          headingLines: ["Multi", "Family"],
          mobileRowTitle: "Multi Family",
          categoryLines: ["5+ Units /", "Mixed Use"],
          metrics: [
            { label: "Loan Amount", value: "$300,000 - $10,000,000" },
            { label: "Max Loan to Value", value: "75% LTV" },
            { label: "Term Length", value: "30 Year Fixed" },
            { label: "Additional", value: "Interest Only Option" },
          ],
        },
        {
          id: "cross-portfolio",
          number: "04",
          tabLabelLines: ["Cross", "Portfolio"],
          headingLines: ["Cross", "Portfolio"],
          mobileRowTitle: "Cross Portfolio",
          categoryLines: ["1-4 Units /", "Townhomes /", "Condos"],
          extraNote: "5-20 Unit Properties Allowed",
          metrics: [
            { label: "Loan Amount", value: "$1,000,000 - $15,000,000" },
            { label: "Max Loan to Value", value: "75% LTV" },
            { label: "Term Length", value: "30 Year Fixed" },
            { label: "Additional", value: "Interest Only Option" },
          ],
        },
      ]}
    />
  );
}
