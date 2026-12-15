
export function ServiceIntro({ service, CLIENT_LOGOS, LOGO_SRC, labels }: { service: { intro: string; headline: string; insert: string; ending: string }; CLIENT_LOGOS: readonly string[]; LOGO_SRC: Record<string, string>; labels: { eyebrow: string; logos: string; showLogos: boolean } }) {
  return (
    <>
      <section className="service-intro">
        <div className="service-lead service-reveal">
          <p className="service-eyebrow">{labels.eyebrow}</p>
          <p>{service.intro}</p>
        </div>
        <h1 className="service-reveal">
          {service.headline} <em>{service.insert}</em> {service.ending}
        </h1>
      </section>
      {labels.showLogos && (
        <div className="service-logos" aria-label={labels.logos}>
          {CLIENT_LOGOS.slice(0, 11).map((name) => (
            <div className="logo-slot" data-logo={name} key={name}>
              <img src={LOGO_SRC[name]} alt={name} loading="lazy" />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
