import type { Ref } from "react";

/** "We design for that moment" — the draggable 3D tornado of project imagery. */
export function MomentScene({ ref, id, labels }: { ref?: Ref<HTMLElement>; id?: string; labels: Record<"title" | "help" | "hint" | "continueLabel" | "first" | "insert" | "last", string> }) {
  return (
    <section ref={ref} data-rk-garcy=""
      id={id}
      className="next-scene"
      aria-label={labels.title}
      aria-describedby="tornado-help"
      aria-hidden="true"
      tabIndex={0}
      inert
    >
      <p id="tornado-help" className="sr-only">
        {labels.help}
      </p>
      <p className="tornado-hint" aria-hidden="true">{labels.hint}</p>
      <button className="moment-continue" type="button" aria-label={labels.continueLabel} disabled>↓</button>
      <div className="tornado" aria-hidden="true">
        <div className="tornado-cards" />
      </div>
      <h2 className="moment-title" aria-label={`${labels.first} ${labels.insert} ${labels.last}`}>
        <span className="moment-words" aria-hidden="true">
          <span>{labels.first}</span>
          <span className="moment-line">
            <em>{labels.insert}</em>
            <span>{labels.last}</span>
          </span>
        </span>
        <canvas className="headline-pixels" aria-hidden="true" />
      </h2>
    </section>
  );
}
