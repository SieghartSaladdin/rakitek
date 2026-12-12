"use client";

import { useRef } from "react";
import { ICONS } from "./assets";
import { VIDEO_FULL } from "./content";
import { useEngine } from "./scope";
import { bootServicePage } from "./service-page";
import { TestimonialCard, type GarcyTestimonial } from "./testimonial-card";
import "./defaults.css";
import "./details.css";
import { DEMO_CLOSING, DEMO_FAQS, DEMO_PROCESS } from "./demo-details";

export interface GarcyServiceFaqProps {
  process?: { title: string; items: string[]; text: string };
  testimonials?: GarcyTestimonial[];
  faqTitle?: string;
  faqs?: { question: string; answer: string }[];
  closing?: { text: string; ctaLabel: string; ctaHref: string };
  /** Links to the other services, then the way home. */
  related?: { title: string; href: string; type: string }[];
  relatedLabel?: string;
  testimonialsLabel?: string;
  closeLabel?: string;
  /** Render on the source's scrolling service surface (rounded dark panel inside a 4px paper bezel). */
  stage?: boolean;
  /** Pixel reveal on scroll, drag strips, play-key pixels and the video player from the source service page engine. */
  engine?: boolean;
}

const face = (id: string) => `https://images.unsplash.com/${id}?w=200&h=200&q=80&auto=format&fit=crop`;
const TESTIMONIALS: GarcyTestimonial[] = [
  { kind: "text", id: "ana", headline: "From where we started to where we are now, the difference is night and day.", quote: "They took a rough mock-up and an idea and turned it into something better than we had imagined.", person: "Ana Kovac", role: "Head of Marketing", company: "Northwind", avatar: face("photo-1494790108377-be9c29b29330"), tags: ["Branding", "Website design", "Strategy"] },
  { kind: "video", id: "lukas", person: "Lukas Weber", role: "CEO", company: "Woodland Research", poster: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=75&auto=format&fit=crop" },
  { kind: "text", id: "maja", headline: "Our new brand lifted us to a whole new level.", quote: "It confirmed our credibility with partners and opened doors to work we could not reach before.", person: "Maja Novak", role: "Project Lead", company: "Civic Lab", avatar: face("photo-1438761681033-6461ffad8d80"), tags: ["Branding", "Website design"] },
];

/**
 * The source's ServiceDetails block (the FAQ is one part of that module): process, testimonial strip,
 * native-details FAQ, closing call to action and links to the other services.
 */
function GarcyServiceFaqMarkup({
  process = DEMO_PROCESS,
  testimonials = TESTIMONIALS,
  faqTitle = "A few things you might be wondering.",
  faqs = DEMO_FAQS,
  closing = DEMO_CLOSING,
  related = [{ title: "Website design", href: "#websites", type: "Service" }, { title: "App & SaaS product design", href: "#apps", type: "Service" }, { title: "Back home", href: "#", type: "Page" }],
  relatedLabel = "Other services",
  testimonialsLabel = "Client testimonials",
  closeLabel = "Close",
  stage = true,
  engine = true,
}: GarcyServiceFaqProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEngine(ref, () => {
    if (!engine) return;
    testimonials.forEach((t) => { if (t.kind === "video" && t.full) VIDEO_FULL[t.id] = t.full; });
    bootServicePage();
  });
  return (
    <div ref={ref} className={stage ? "stage service-surface" : undefined}>
      <section className="service-process service-reveal">
        <div>
          <h2>{process.title}</h2>
          <ul>
            {process.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <p>{process.text}</p>
      </section>
      <section className="service-testimonials" aria-label={testimonialsLabel} tabIndex={0}>
        {testimonials.map((item) => (
          <TestimonialCard key={`${item.kind}-${item.id}`} item={item} playIcon={ICONS.play} playLabel={(person) => `Play ${person}'s testimonial`} extraClass="service-reveal" />
        ))}
      </section>
      <section className="service-faq" aria-label={faqTitle}>
        <h2>{faqTitle}</h2>
        {faqs.map((faq) => (
          <details key={faq.question}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </section>
      <section className="service-closing service-reveal">
        <p>{closing.text}</p>
        <a className="case-return" href={closing.ctaHref} data-contact="">
          <span>{closing.ctaLabel}</span>
          <img src={ICONS.arrow} alt="" width={16} height={16} />
        </a>
      </section>
      <nav className="service-related" aria-label={relatedLabel}>
        {related.map((link, i) => (
          <a className={`menu-result${i === related.length - 1 ? " service-home" : ""}`} href={link.href} key={link.href}>
            <span className="menu-result-title">
              {i === related.length - 1 && <img src={ICONS.arrow} alt="" />}
              {link.title}
              {i < related.length - 1 && <img src={ICONS.arrow} alt="" />}
            </span>
            <span className="menu-result-type">{link.type}</span>
          </a>
        ))}
      </nav>
      <dialog className="video-dialog" aria-label="Client testimonial video">
        <button className="video-close" type="button" aria-label="Close video">
          <span aria-hidden="true">×</span> <span>{closeLabel}</span>
        </button>
        <video className="testimonial-player" controls playsInline preload="none" aria-label="Client testimonial" />
      </dialog>
    </div>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyServiceFaq(props: GarcyServiceFaqProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyServiceFaqMarkup {...props} />
    </div>
  );
}

export default GarcyServiceFaq;
