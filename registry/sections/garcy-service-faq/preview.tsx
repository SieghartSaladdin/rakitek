"use client";

import { GarcyServiceFaq } from "./component";
import { DEMO_CLOSING, DEMO_FAQS, DEMO_PROCESS } from "./demo-details";

export default function GarcyServiceFaqPreview() {
  return (
    <>
      <div style={{ position: "fixed", inset: 0, background: "var(--rk-paper)" }} />
      <GarcyServiceFaq
        id="service-details"
        process={DEMO_PROCESS}
        faqTitle="A few things you might be wondering."
        faqs={DEMO_FAQS}
        closing={DEMO_CLOSING}
        related={[{ title: "Website design", href: "#websites" }, { title: "App & SaaS product design", href: "#apps" }]}
        serviceType="Service"
        home={{ label: "Back home", href: "#", type: "Page" }}
        relatedLabel="Other services"
        testimonialsLabel="Client testimonials"
        closeLabel="Close"
        stage={true}
        engine={true}
      />
    </>
  );
}
