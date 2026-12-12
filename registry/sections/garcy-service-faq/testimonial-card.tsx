import { Fragment } from "react";

export type GarcyTestimonial =
  | { kind: "text"; id: string; headline: string; quote: string; person: string; role: string; company: string; avatar: string; tags: string[] }
  | { kind: "video"; id: string; person: string; role: string; company: string; poster: string; loop?: string; full?: string };

/** Glass quote card or looping video card: the source's TestimonialCard markup, filled from data. */
export function TestimonialCard({ item, playIcon, playLabel, extraClass = "" }: { item: GarcyTestimonial; playIcon: string; playLabel: (person: string) => string; extraClass?: string }) {
  if (item.kind === "video") {
    return (
      <article className={`testimonial video-testimonial ${extraClass}`.trim()}>
        <video data-person={item.id} muted loop playsInline preload="none" poster={item.poster} aria-hidden="true">
          {item.loop && <source src={item.loop} type="video/mp4" />}
        </video>
        <div className="reel-dither" aria-hidden="true" />
        <button className="person video-play" type="button" data-testimonial={item.id} data-person={item.person} aria-label={playLabel(item.person)}>
          <span className="play-square">
            <img src={playIcon} alt="" width={45} height={45} />
            <canvas className="play-pixels" width={90} height={90} aria-hidden="true" />
          </span>
          <span className="person-label">
            {item.person}
            <span>{item.role}</span>
            <span>{item.company}</span>
          </span>
        </button>
      </article>
    );
  }
  return (
    <article className={`testimonial text-testimonial supplied-testimonial ${extraClass}`.trim()} data-quote={item.id}>
      <div className="testimonial-copy">
        <h3>{item.headline}</h3>
        <blockquote>{item.quote}</blockquote>
      </div>
      <div className="person">
        <img src={item.avatar} alt="" width={45} height={45} loading="lazy" />
        <p>
          {item.person}
          <span>{item.role}</span>
          <span>{item.company}</span>
        </p>
      </div>
      <p className="testimonial-tags">
        {item.tags.map((tag, i) => (
          <Fragment key={i}>
            {i > 0 && <br />}
            {tag}
          </Fragment>
        ))}
      </p>
    </article>
  );
}
