import { LocoTeamManifesto } from "./component";

export default function Preview() {
  return (
    <div style={{ display: "flow-root", backgroundColor: "var(--rk-bg)" }}>
      <LocoTeamManifesto
      id="preview-team-manifesto"
      headline="Design and code are only tools of expression. What sets us and our work apart is people. We're a small group of creative thinkers who craft bespoke digital-first brand identities and experiences, tailor-made for you and your audience."
      showHeadlineMarks={true}
      captionLines={["Always looking", "for top shelf talent"]}
      showCaption={true}
      body="From strategy to deployment and maintenance, we're the ultimate digital one-stop shop. Over the past 15 years, our studio has become a go-to for meaningful, inventive, results-driven digital experiences, web design and branding. Freshness guaranteed."
      ctas={[
        { label: "Agency", href: "#agency", icon: "→" },
        { label: "Careers", href: "#careers", icon: "→" },
      ]}
      members={[
        { name: "Claire Moreau", role: "Creative Director" },
        { name: "David Chen", role: "Design Lead" },
        { name: "Nadia Ouellet", role: "Technical Director" },
        { name: "Tomasz Kowalski", role: "Motion Designer" },
      ]}
      canvasAriaLabelPrefix="Team showcase"
      canvasAriaLabelHint="click to cycle team members"
      />
    </div>
  );
}
