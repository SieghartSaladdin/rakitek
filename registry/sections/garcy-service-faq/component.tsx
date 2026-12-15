"use client";

import { useRef } from "react";
import { VIDEO_FULL } from "./content";
import { DEMO_CLOSING, DEMO_FAQS, DEMO_PROCESS, DEMO_TESTIMONIALS } from "./demo-details";
import { useEngine } from "./scope";
import { ServiceDetails } from "./ServiceDetails";
import { bootServicePage } from "./service-page";
import type { TestimonialRef } from "./TestimonialCard";
import { VideoDialog } from "./VideoDialog";
import "./defaults.css";
import "./details.css";

/** The copied source markup, for a host that renders its own service page. */
export { ServiceDetails };
export type GarcyTestimonial = TestimonialRef;

export interface GarcyServiceFaqProps {
  id?: string;
  process?: { title: string; items: string[]; text: string };
  testimonials?: GarcyTestimonial[];
  faqTitle?: string;
  faqs?: { question: string; answer: string }[];
  closing?: { text: string; ctaLabel: string; ctaHref: string };
  /** Links to the other services; the way home follows them. */
  related?: { title: string; href: string }[];
  relatedLabel?: string;
  serviceType?: string;
  home?: { label: string; href: string; type: string };
  testimonialsLabel?: string;
  closeLabel?: string;
  /** Render on the source's scrolling service surface (rounded dark panel inside a 4px paper bezel). */
  stage?: boolean;
  /** Pixel reveal on scroll, drag strips, play-key pixels and the video player from the source service page engine. */
  engine?: boolean;
}

/**
 * The source's ServiceDetails block (the FAQ is one part of that module): process, testimonial strip,
 * native-details FAQ, closing call to action and links to the other services.
 */
export function GarcyServiceFaq({
  id,
  process = DEMO_PROCESS,
  testimonials = DEMO_TESTIMONIALS,
  faqTitle = "A few things you might be wondering.",
  faqs = DEMO_FAQS,
  closing = DEMO_CLOSING,
  related = [{ title: "Website design", href: "#websites" }, { title: "App & SaaS product design", href: "#apps" }],
  relatedLabel = "Other services",
  serviceType = "Service",
  home = { label: "Back home", href: "#", type: "Page" },
  testimonialsLabel = "Client testimonials",
  closeLabel = "Close",
  stage = true,
  engine = true,
}: GarcyServiceFaqProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEngine(ref, () => {
    if (!engine) return;
    for (const t of testimonials) if (t.kind === "video" && t.full) VIDEO_FULL[t.id] = t.full;
    bootServicePage();
  }, stage ? "self" : "parent");
  // The source keys testimonials and the related list by the current service path; here the page is its own service.
  const service = { path: "", processTitle: process.title, items: process.items, process: process.text, faqs, closing: closing.text };
  const labels = { testimonials: testimonialsLabel, faq: faqTitle, cta: closing.ctaLabel, ctaHref: closing.ctaHref, related: relatedLabel, service: serviceType, home: home.label, homeHref: home.href, page: home.type };
  const scene = (
    <>
      <ServiceDetails ref={stage ? undefined : ref} service={service} SERVICES={related.map((r) => ({ path: r.href, title: r.title }))} TESTIMONIAL_ORDER={{ "": testimonials }} labels={labels} />
      <VideoDialog labels={{ dialog: "Client testimonial video", close: closeLabel, closeAria: "Close video", player: "Client testimonial" }} />
    </>
  );
  return stage ? <div ref={ref} id={id} className="stage service-surface" data-rk-garcy="">{scene}</div> : scene;
}

export default GarcyServiceFaq;
