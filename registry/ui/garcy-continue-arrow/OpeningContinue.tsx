/** The continue button of the source's OpeningScene (the shared scene continue baseline). */
export function OpeningContinue({ labels }: { labels: { continueLabel: string } }) {
  return (
      <button className="opening-continue section-continue" type="button" aria-label={labels.continueLabel} disabled>↓</button>
  );
}
