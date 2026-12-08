"use client";

import { GarcyStudioDemoPage } from "./component";
import { GARCY_STUDIO_DEMO_DATA } from "./demo-data";

export default function GarcyStudioDemoPagePreview() {
  return <GarcyStudioDemoPage data={GARCY_STUDIO_DEMO_DATA} initialScene="intro" />;
}
