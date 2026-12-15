import type { Ref } from "react";
import { ICONS } from "./assets";
import { MultiLine } from "./MultiLine";

export type TestimonialRef = { kind: "text"; id: string; headline: string; quote: string; person: string; role: string; company: string; avatar: string; tags: string[] } | { kind: "video"; id: string; person: string; role: string; company: string; poster: string; loop?: string; full?: string };

type Props = { item: TestimonialRef; extraClass?: string; ref?: Ref<HTMLElement> };

/** Glass quote card or looping video card, as used in every testimonial carousel. */
export function TestimonialCard({ item, extraClass = "", ref }: Props) {
  if (item.kind === "video") {
    const v = item;
    return (
      <article ref={ref} data-rk-garcy="" className={`testimonial video-testimonial ${extraClass}`.trim()}>
        <video data-person={v.id} muted loop playsInline preload="none" poster={v.poster} aria-hidden="true">
          <source src={v.loop} type="video/mp4" />
        </video>
        <div className="reel-dither" aria-hidden="true" />
        <button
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
      </article>
    );
  }
  const t = item;
  return (
    <article ref={ref} data-rk-garcy="" className={`testimonial text-testimonial supplied-testimonial ${extraClass}`.trim()} data-quote={t.id}>
      <div className="testimonial-copy">
        <h3>{t.headline}</h3>
        <blockquote>{t.quote}</blockquote>
      </div>
      <div className="person">
        <img src={t.avatar} alt="" width={45} height={45} loading="lazy" />
        <p>
          {t.person}
          <span>{t.role}</span>
          <span>{t.company}</span>
        </p>
      </div>
      <p className="testimonial-tags">
        <MultiLine lines={t.tags} />
      </p>
    </article>
  );
}
