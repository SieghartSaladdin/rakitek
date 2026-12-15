import type { Ref } from "react";
import { ICONS } from "./assets";

/** The play chip of a video card in the source's TestimonialCard. */
export function PlayChip({ ref, onClick, v }: { ref?: Ref<HTMLButtonElement>; onClick?: () => void; v: { id: string; person: string; role: string; company: string } }) {
  return (
        <button
          ref={ref}
          onClick={onClick}
          data-rk-garcy=""
          className="person video-play"
          type="button"
          data-testimonial={v.id}
          data-person={v.person}
          aria-label={`Play ${v.person}'s testimonial`}
        >
          <span className="play-square">
            <img src={ICONS.play} alt="" width={45} height={45} />
            <canvas className="play-pixels" width={90} height={90} aria-hidden="true" />
          </span>
          <span className="person-label">
            {v.person}
            <span>{v.role}</span>
            <span>{v.company}</span>
          </span>
        </button>
  );
}
