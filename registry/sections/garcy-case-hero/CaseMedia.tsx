import type { Media } from "./types";

type Props = { media: Media; eager?: boolean; deferred?: boolean };

/** Image or looping video. Deferred media is resolved by the case-page engine on open. */
export function CaseMedia({ media, eager = false, deferred = true }: Props) {
  const style = { objectPosition: media.position ?? "center" };
  if (media.kind === "video") {
    return (
      <video
        width={media.width}
        height={media.height}
        muted
        loop
        playsInline
        preload="none"
        data-src={media.src}
        data-defer-poster={media.poster}
        aria-label={media.label}
        style={style}
      />
    );
  }
  const source = deferred ? { "data-defer-src": media.src } : { src: media.src };
  return (
    <img
      {...source}
      alt={media.alt}
      width={media.width}
      height={media.height}
      sizes={media.sizes}
      decoding="async"
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      style={style}
    />
  );
}
