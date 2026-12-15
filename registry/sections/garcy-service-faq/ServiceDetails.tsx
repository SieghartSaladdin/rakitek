import { ICONS } from "./assets";
import { TestimonialCard, type TestimonialRef } from "./TestimonialCard";

const Arrow = () => <img src={ICONS.arrow} alt="" />;

/** Process, testimonials, FAQ, closing call-to-action and links to the other services. */
export function ServiceDetails({ service, SERVICES, TESTIMONIAL_ORDER, labels }: { service: { path: string; processTitle: string; items: readonly string[]; process: string; faqs: readonly { question: string; answer: string }[]; closing: string }; SERVICES: readonly { path: string; title: string }[]; TESTIMONIAL_ORDER: Record<string, readonly TestimonialRef[]>; labels: Record<"testimonials" | "faq" | "cta" | "ctaHref" | "related" | "service" | "home" | "homeHref" | "page", string> }) {
  const key = service.path.replace(/^\//, "");
  return (
    <>
      <section className="service-process service-reveal">
        <div>
          <h2>{service.processTitle}</h2>
          <ul>
            {service.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <p>{service.process}</p>
      </section>
      <section className="service-testimonials" aria-label={labels.testimonials} tabIndex={0}>
        {(TESTIMONIAL_ORDER[key] ?? []).map((item) => (
          <TestimonialCard key={`${item.kind}-${item.id}`} item={item} extraClass="service-reveal" />
        ))}
      </section>
      <section className="service-faq" aria-labelledby="service-faq-title">
        <h2 id="service-faq-title">{labels.faq}</h2>
        {service.faqs.map((faq) => (
          <details key={faq.question}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </section>
      <section className="service-closing service-reveal">
        <p>{service.closing}</p>
        <a className="case-return" href={labels.ctaHref} data-contact="">
          <span>{labels.cta}</span>
          <img src={ICONS.arrow} alt="" width={16} height={16} />
        </a>
      </section>
      <nav className="service-related" aria-label={labels.related}>
        {SERVICES.filter((s) => s.path !== service.path).map((s) => (
          <a className="menu-result" href={s.path} key={s.path}>
            <span className="menu-result-title">
              {s.title}
              <Arrow />
            </span>
            <span className="menu-result-type">{labels.service}</span>
          </a>
        ))}
        <a className="menu-result service-home" href={labels.homeHref}>
          <span className="menu-result-title">
            <Arrow />
            {labels.home}
          </span>
          <span className="menu-result-type">{labels.page}</span>
        </a>
      </nav>
    </>
  );
}
