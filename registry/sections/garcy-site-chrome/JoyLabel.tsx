import type { Ref } from "react";

/** The studio line of the source's Experience stage. */
export function JoyLabel({ ref, SITE }: { ref?: Ref<HTMLParagraphElement>; SITE: { since: string } }) {
  return (
        <p ref={ref} data-rk-garcy="" className="joy-label">{SITE.since}</p>
  );
}
