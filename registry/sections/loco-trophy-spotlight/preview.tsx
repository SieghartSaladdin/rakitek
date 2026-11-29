import { LocoTrophySpotlight } from "./component";

export default function Preview() {
  return (
    <LocoTrophySpotlight
      id="preview-trophy-spotlight"
      yearsLabel="©2008-2026"
      showYearsLabel={true}
      lines={["Seven Years", "Running", "2018-2024"]}
      ctaLabel="The dynasty"
      ctaHref="#awards"
      ctaIcon="→"
      ctaExternal={false}
      showCta={true}
      crestMonogram="M"
      crestTopText="DIGITAL CRAFT RECOGNITION"
      crestBottomText="2018 - 2024"
      canvasAriaLabel="Interactive recognition crest showcase"
    />
  );
}
