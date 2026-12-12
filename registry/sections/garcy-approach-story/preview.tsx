"use client";

import { GarcyApproachStory } from "./component";
import { DEMO_LOGOS, DEMO_PARAGRAPHS, DEMO_TESTIMONIALS } from "./demo-story";

export default function GarcyApproachStoryPreview() {
  return (
    <>
      <div style={{ position: "fixed", inset: 0, background: "var(--rk-paper)" }} />
      <GarcyApproachStory
        id="approach"
        paragraphs={DEMO_PARAGRAPHS}
        title={{ first: "For those", before: "who", insert: "don’t", after: "want", last: "to play it safe." }}
        logos={DEMO_LOGOS}
        testimonials={DEMO_TESTIMONIALS}
        ariaLabel="Our approach and client stories"
        logosLabel="Selected clients"
        testimonialsLabel="Client testimonials. Drag or use left and right arrows."
        continueLabel="Continue to final screen"
        playLabel={(person) => `Play ${person}'s testimonial`}
        closeLabel="Close"
        stage={true}
        engine={true}
        onContinue={undefined}
      />
    </>
  );
}
