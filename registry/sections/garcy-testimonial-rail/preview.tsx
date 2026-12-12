"use client";

import { GarcyTestimonialRail } from "./component";
import { DEMO_TESTIMONIALS } from "./demo-story";

export default function GarcyTestimonialRailPreview() {
  return (
    <>
      <div style={{ position: "fixed", inset: 0, background: "var(--rk-paper)" }} />
      <GarcyTestimonialRail
        id="testimonials"
        testimonials={DEMO_TESTIMONIALS}
        ariaLabel="Client testimonials. Drag or use left and right arrows."
        playLabel={(person) => `Play ${person}'s testimonial`}
        closeLabel="Close"
        stage={true}
        engine={true}
      />
    </>
  );
}
