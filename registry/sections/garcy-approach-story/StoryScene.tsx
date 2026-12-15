import type { Ref } from "react";
import { TestimonialCard, type TestimonialRef } from "./TestimonialCard";

/** Approach copy, client logo wall and testimonial carousel on a native scroll runway. */
export function StoryScene({ ref, id, STORY_COPY, TESTIMONIAL_ORDER, labels }: { ref?: Ref<HTMLElement>; id?: string; STORY_COPY: readonly string[]; TESTIMONIAL_ORDER: { home: readonly TestimonialRef[] }; labels: Record<"title" | "introA" | "introAccent" | "introB" | "outroA" | "outroB" | "heading" | "first" | "before" | "insert" | "after" | "last" | "logos" | "continueLabel" | "testimonials", string> }) {
  return (
    <section ref={ref} data-rk-garcy="" id={id} className="story" aria-label={labels.title} tabIndex={0} aria-hidden="true" inert>
      <div className="story-runway">
        <div className="story-viewport">
          <div className="story-copy">
            <p>
              {labels.introA} <em>{labels.introAccent}</em>
              <br />
              {labels.introB}
            </p>
            {STORY_COPY.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p>
              {labels.outroA}
              <br />
              {labels.outroB}
            </p>
          </div>
          <h2 className="story-title" aria-label={labels.heading}>
            <span aria-hidden="true">{labels.first}</span>
            <span className="story-middle" aria-hidden="true">
              <span>{labels.before}</span>
              <em className="story-insert">{labels.insert}</em>
              <span className="story-want">{labels.after}</span>
            </span>
            <span aria-hidden="true">{labels.last}</span>
          </h2>
          <div className="logo-wall" role="group" aria-label={labels.logos} />
          <button className="story-continue section-continue" type="button" aria-label={labels.continueLabel}>↓</button>
          <div className="testimonials" tabIndex={0} role="region" aria-label={labels.testimonials}>
            <div className="testimonial-track">
              {TESTIMONIAL_ORDER.home.map((item) => (
                <TestimonialCard key={`${item.kind}-${item.id}`} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
