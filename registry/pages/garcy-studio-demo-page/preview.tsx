"use client";

import { GarcyStudioDemoPage } from "./component";
import { GARCY_STUDIO_DEMO_DATA } from "./studio";

export default function GarcyStudioDemoPagePreview() {
  return <GarcyStudioDemoPage data={GARCY_STUDIO_DEMO_DATA} regionLabel="Project details" backLabel="Back" returnLabel="Back to projects" creditsLabel="Credits" />;
}
