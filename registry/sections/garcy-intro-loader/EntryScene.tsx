import type { Ref } from "react";
import { MultiLine } from "./MultiLine";

/** Loader: dithered still, Lottie wordmark and the two enter buttons. */
export function EntryScene({ ref, id, ENTRY_INTRO, SITE, labels, media }: { ref?: Ref<HTMLElement>; id?: string; ENTRY_INTRO: readonly string[]; SITE: { since: string }; labels: Record<"title" | "logo" | "status" | "enter" | "enterAria" | "noteA" | "noteB" | "secondary", string>; media: Record<"image" | "since" | "logo" | "art", string> }) {
  return (
    <section ref={ref} data-rk-garcy="" id={id} className="entry" aria-label={labels.title}>
      <img className="entry-image" src={media.image} alt="" fetchPriority="high" width={1920} height={1362} crossOrigin="anonymous" />
      <p className="entry-intro">
        <MultiLine lines={ENTRY_INTRO} />
      </p>
      <p className="entry-since">
        <img src={media.since} alt="" />
        {SITE.since}
      </p>
      <canvas className="entry-dither" aria-hidden="true" />
      <canvas className="entry-spotlight" aria-hidden="true" />
      <div className="entry-center">
        <div className="entry-logo" role="img" aria-label={labels.logo}>
          <img src={media.logo} alt="" />
        </div>
        <p className="entry-status" role="status">{labels.status}</p>
        <div className="entry-actions" hidden>
          <button className="enter-sound" type="button" aria-label={labels.enterAria}>
            <span>{labels.enter}</span>
            <span className="entry-choice-note">
              <span>{labels.noteA}</span>
              <span>{labels.noteB}</span>
            </span>
            <img className="entry-sound-art" src={media.art} alt="" />
          </button>
          <button className="enter-silent" type="button">{labels.secondary}</button>
        </div>
      </div>
    </section>
  );
}
