import { TestimonialCard } from "./TestimonialCard";

/** The testimonial carousel subtree of the source's StoryScene. */
export function TestimonialRail({ id, TESTIMONIAL_ORDER, labels }: { id?: string; TESTIMONIAL_ORDER: { home: readonly Parameters<typeof TestimonialCard>[0]["item"][] }; labels: { testimonials: string } }) {
  return (
          <div id={id} className="testimonials" tabIndex={0} role="region" aria-label={labels.testimonials}>
            <div className="testimonial-track">
              {TESTIMONIAL_ORDER.home.map((item) => (
                <TestimonialCard key={`${item.kind}-${item.id}`} item={item} />
              ))}
            </div>
          </div>
  );
}
