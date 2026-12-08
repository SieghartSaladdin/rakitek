import { GarcyServiceFaq } from "./component";

export default function GarcyServiceFaqPreview() {
  return (
    <GarcyServiceFaq
      id="faq"
      title="A few things you might be wondering."
      openIndex={-1}
      items={[
        { question: "What should I expect from a branding project?", answer: "We start by understanding your business, audience and goals. Together we explore the creative direction, refine the identity and prepare practical guidelines." },
        { question: "Will I receive the final design files?", answer: "Yes. You receive the final source files, exports for print and screen, and guidelines your team can use." },
        { question: "How long does a project usually take?", answer: "Most identity projects take eight to twelve weeks, depending on scope, feedback rounds and the number of applications." },
        { question: "Can you work with our in-house team?", answer: "Of course. We regularly hand over systems to in-house designers and developers and stay available for questions." },
        { question: "Do you also design packaging and print?", answer: "Yes. Packaging, labels and printed matter are part of most identity projects, prepared with your printer." },
      ]}
    />
  );
}
