import type { Ref } from "react";

/** The continue button of the source's StoryScene (low placement under the testimonial rail). */
export function StoryContinue({ ref, onClick, labels }: { ref?: Ref<HTMLButtonElement>; onClick?: () => void; labels: { continueLabel: string } }) {
  return (
          <button ref={ref} onClick={onClick} data-rk-garcy="" className="story-continue section-continue" type="button" aria-label={labels.continueLabel}>↓</button>
  );
}
