"use client";

import { GarcyTornadoGallery } from "./component";

const IDS = [
  "photo-1586023492125-27b2c045efd7", "photo-1497366216548-37526070297c", "photo-1524758631624-e2822e304c36", "photo-1517245386807-bb43f82c33c4",
  "photo-1493663284031-b7e3aefcae8e", "photo-1505693416388-ac5ce068fe85", "photo-1556761175-5973dc0f32e7", "photo-1522071820081-009f0129c71c",
  "photo-1600880292203-757bb62b4baf", "photo-1531403009284-440f080d1e12", "photo-1542744173-8e7e53415bb0", "photo-1553877522-43269d4ea984",
  "photo-1519389950473-47ba0277781c", "photo-1504384308090-c894fdcc538d", "photo-1529156069898-49953e39b3ac", "photo-1515378791036-0648a3ef77b2",
  "photo-1556761175-b413da4baf72", "photo-1552664730-d307ca884978", "photo-1600585154340-be6161a56a0c", "photo-1499951360447-b19be8fe80f5",
];

export default function GarcyTornadoGalleryPreview() {
  return (
    <GarcyTornadoGallery
      id="moments"
      layout="standalone"
      images={IDS.map((id) => ({ src: `https://images.unsplash.com/${id}?w=420&q=70&auto=format&fit=crop`, alt: "" }))}
      headline={["We design", { insert: "for", after: "that moment." }]}
      headlineInsertWidth={34}
      ariaLabel="We design for that moment"
      helpText="Drag to rotate and move the gallery. Use arrow keys to explore and Home to reset the view."
      hint={"Drag to explore · Scroll to continue"}
      showHint={true}
      continueLabel="Continue to our work"
      showContinue={true}
      headlineDelayMs={1300}
      exitAnimation={true}
      onContinue={() => undefined}
      start="mount"
    />
  );
}
