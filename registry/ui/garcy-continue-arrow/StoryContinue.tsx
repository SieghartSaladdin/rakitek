/** The continue button of the source's StoryScene (low placement under the testimonial rail). */
export function StoryContinue({ labels }: { labels: { continueLabel: string } }) {
  return (
          <button className="story-continue section-continue" type="button" aria-label={labels.continueLabel}>↓</button>
  );
}
