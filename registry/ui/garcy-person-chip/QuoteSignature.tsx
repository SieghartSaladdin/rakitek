import type { Ref } from "react";

/** The signature of a quote card in the source's TestimonialCard. */
export function QuoteSignature({ ref, t }: { ref?: Ref<HTMLDivElement>; t: { avatar: string; person: string; role: string; company: string } }) {
  return (
      <div ref={ref} data-rk-garcy="" className="person">
        <img src={t.avatar} alt="" width={45} height={45} loading="lazy" />
        <p>
          {t.person}
          <span>{t.role}</span>
          <span>{t.company}</span>
        </p>
      </div>
  );
}
