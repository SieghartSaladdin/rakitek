/** The headline subtree of the source's MomentScene. */
export function MomentTitle({ labels }: { labels: Record<"title" | "first" | "insert" | "last", string> }) {
  return (
      <h2 className="moment-title" aria-label={labels.title}>
        <span className="moment-words" aria-hidden="true">
          <span>{labels.first}</span>
          <span className="moment-line">
            <em>{labels.insert}</em>
            <span>{labels.last}</span>
          </span>
        </span>
        <canvas className="headline-pixels" aria-hidden="true" />
      </h2>
  );
}
