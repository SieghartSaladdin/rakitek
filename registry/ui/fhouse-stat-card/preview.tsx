"use client";

import { FhouseStatCard } from "./component";

export default function FhouseStatCardPreview() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        gap: "16px",
        width: "100%",
      }}
    >
      <FhouseStatCard
        id="preview-stat-purple"
        value="18"
        label="Custom Loan Products"
        variant="purple"
      />
      <FhouseStatCard
        id="preview-stat-blue"
        value="99%"
        label="Client Success Rate"
        variant="blue"
      />
      <FhouseStatCard
        id="preview-stat-mint"
        value="$25B"
        label="In Lending Experience"
        variant="mint"
      />
    </div>
  );
}
