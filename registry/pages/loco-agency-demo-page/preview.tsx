import { LocoAgencyDemoPage } from "./component";
import { LOCO_AGENCY_DEMO_DATA } from "./demo-data";

export default function Preview() {
  return <LocoAgencyDemoPage id="top" data={LOCO_AGENCY_DEMO_DATA} />;
}
