"use client";

import { EraProjectFacts } from "./component";

export default function EraProjectFactsPreview() {
  return (
    <EraProjectFacts
      id="project-facts"
      eyebrow="A place to live, to return year after year"
      showEyebrow={true}
      showDivider={true}
      defaultOpenId={null}
      items={[
        {
          id: "developer",
          title: "Developer",
          description: "Helios Coastal Development Group.",
        },
        {
          id: "sales-advisory",
          title: "Sales & Marketing",
          description: "Solara Private Advisory.",
        },
        {
          id: "license",
          title: "License obtained",
          description:
            "All building permits and active municipal construction approvals are in place. Full documentation is open for review, with site visits and progress updates available year-round.",
        },
        {
          id: "timeline",
          title: "2026",
          description:
            "Currently under construction. Phase one residences and landscaped communal gardens are underway, delivering completed turnkey homes on schedule.",
        },
      ]}
    />
  );
}
