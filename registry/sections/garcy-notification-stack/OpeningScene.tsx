import type { Ref } from "react";

/** Reel video with the notification stack ("brands that get that text"). */
export function OpeningScene({ ref, id, labels, media }: { ref?: Ref<HTMLElement>; id?: string; labels: Record<"title" | "continueLabel" | "stack" | "list", string>; media: { poster: string; video?: string } }) {
  return (
    <section ref={ref} data-rk-garcy="" id={id} className="opening" aria-label={labels.title} tabIndex={-1} inert>
      <h1 className="sr-only">{labels.title}</h1>
      <button className="opening-continue section-continue" type="button" aria-label={labels.continueLabel} disabled>↓</button>
      <video className="reel" muted loop playsInline preload="none" poster={media.poster} aria-hidden="true">
        {media.video && <source src={media.video} type="video/mp4" />}
      </video>
      <div className="reel-shade" aria-hidden="true" />
      <div className="reel-dither" aria-hidden="true" />
      <div className="video-reveal" aria-hidden="true" />
      <div
        className="notifications"
        role="button"
        tabIndex={0}
        aria-label={labels.stack}
        aria-expanded="false"
        aria-controls="notification-list"
        aria-disabled="true"
      >
        <ol id="notification-list" className="notification-list" aria-label={labels.list} />
      </div>
      <p className="sr-only announcements" role="status" aria-live="polite" aria-atomic="true" />
    </section>
  );
}
