import { LocoHeroStage } from "./component";

export default function Preview() {
  return (
    <LocoHeroStage
      id="preview-hero-stage"
      titleLine1="Meridian®"
      titleLine2="Digital-first Design Agency"
      backgroundAlt="Crimson dark studio lighting backdrop"
      showLeadingStamp={true}
      stampLeftText="OPS"
      stampTopRightText="DES"
      stampBottomRightText="DEV"
      showTrailingStamp={true}
      trailingCode="STD"
    />
  );
}
