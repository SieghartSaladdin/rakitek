import type { Ref } from "react";

/** The client wall subtree of the source's ServiceIntro. */
export function ClientLogos({ ref, CLIENT_LOGOS, LOGO_SRC, labels }: { ref?: Ref<HTMLDivElement>; CLIENT_LOGOS: readonly string[]; LOGO_SRC: Record<string, string>; labels: { logos: string } }) {
  return (
      <div ref={ref} data-rk-garcy="" className="service-logos" aria-label={labels.logos}>
        {CLIENT_LOGOS.slice(0, 11).map((name) => (
          <div className="logo-slot" data-logo={name} key={name}>
            <img src={LOGO_SRC[name]} alt={name} loading="lazy" />
          </div>
        ))}
      </div>
  );
}
