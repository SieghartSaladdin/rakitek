"use client";

import { GarcyTornadoGallery } from "./component";
import { DEMO_GALLERY } from "./demo-gallery";

export default function GarcyTornadoGalleryPreview() {
  return (
    <GarcyTornadoGallery
      id="moments"
      images={DEMO_GALLERY}
      headline={{ first: "We design", insert: "for", last: "that moment." }}
      ariaLabel="We design for that moment"
      helpText="Drag to rotate and move the gallery. Use arrow keys to explore and Home to reset the view."
      hint="Drag to explore · Scroll to continue"
      continueLabel="Continue to portfolio"
      stage={true}
      engine={true}
      onContinue={undefined}
    />
  );
}
