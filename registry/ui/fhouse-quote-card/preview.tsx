"use client";

import { FhouseQuoteCard } from "./component";

export default function FhouseQuoteCardPreview() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: "16px",
        width: "100%",
      }}
    >
      <FhouseQuoteCard
        id="preview-quote-blue"
        quoteLines={[
          "The only capital partner",
          "that keeps pace with",
          "all-cash acquisitions",
          "on tight timelines.",
        ]}
        author="Steven B."
        role="Property Investor"
        variant="blue"
      />
      <FhouseQuoteCard
        id="preview-quote-dark"
        quoteLines={[
          "Keystone's advisory team",
          "always delivers",
          "reliable and",
          "efficient closings.",
        ]}
        author="Michael P."
        role="Managing Counsel"
        variant="dark"
      />
    </div>
  );
}
