import type { Ref } from "react";

/** The continue button of the source's OpeningScene (the shared scene continue baseline). */
export function OpeningContinue({ ref, onClick, labels }: { ref?: Ref<HTMLButtonElement>; onClick?: () => void; labels: { continueLabel: string } }) {
  return (
      <button ref={ref} onClick={onClick} data-rk-garcy="" className="opening-continue section-continue" type="button" aria-label={labels.continueLabel} disabled>↓</button>
  );
}
