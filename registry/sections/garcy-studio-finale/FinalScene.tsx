import type { Ref } from "react";
import { MultiLine } from "./MultiLine";

export type FinalSite = { name: string; address: readonly string[]; copyright: string; email: string };
export type TeamMember = { image: string; alt: string; role?: string; name?: string; profileHref?: string };

/** Studio finale: closing copy, spinning joy mark, address and the team strip. */
export function FinalScene({ ref, id, FINAL_COPY, SITE, TEAM, labels, media }: { ref?: Ref<HTMLElement>; id?: string; FINAL_COPY: readonly string[]; SITE: FinalSite; TEAM: readonly TeamMember[]; labels: Record<"title" | "lineA" | "lineB" | "lineC" | "accent" | "mark" | "team", string>; media: { mark: string } }) {
  return (
    <section ref={ref} data-rk-garcy="" id={id} className="final-scene" aria-label={labels.title} tabIndex={0} aria-hidden="true" inert>
      <div className="final-copy">
        {FINAL_COPY.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
      <h2 className="final-title">
        {labels.lineA}
        <br />
        {labels.lineB}
        <br />
        {labels.lineC} <em>{labels.accent}</em>
      </h2>
      <img className="final-joy" data-defer-src={media.mark} alt={labels.mark} />
      <address className="final-address">
        <strong>{SITE.name}</strong>
        <br />
        <MultiLine lines={SITE.address} />
      </address>
      <p className="final-copyright">{SITE.copyright}</p>
      <div className="team-strip" tabIndex={0} aria-label={labels.team}>
        <div className="team-track">
          {TEAM.map((member) => (
            <article className="team-card" key={member.image}>
              <img data-defer-src={member.image} alt={member.alt} loading="lazy" width={282} height={361} />
              {member.role && (
                <p className="team-label">
                  {member.role}
                  {member.profileHref ? (
                    <a className="tom-profile-link" href={member.profileHref} draggable={false}>
                      {member.name}
                    </a>
                  ) : (
                    <span>{member.name}</span>
                  )}
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
