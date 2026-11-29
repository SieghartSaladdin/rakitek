"use client";

import { FhouseApproachProcess } from "./component";

export default function FhouseApproachProcessPreview() {
  return (
    <FhouseApproachProcess
      id="preview-approach-process"
      processId="preview-process"
      approachHeading="Modern Financing"
      approachSubhead="Investment Property Financing, Reinvented."
      approachBody="At Northstone, our analytical underwriting technology guides every decision. Our structured approach evaluates your investment goals in real time, delivering tailored financing solutions that are faster, smarter, and built directly for your portfolio needs."
      plotImage="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80"
      plotImageAlt="Green architectural plot overview"
      showPlotVisual={true}
      approachItems={[
        { number: "01", title: "Data-Driven Insights", description: "Use live analytics to track market trends and maximize your returns." },
        { number: "02", title: "Smarter, Faster Financing", description: "Our underwriting tech offers custom financing with efficiency and transparency." },
        { number: "03", title: "Optimized Portfolio Growth", description: "Compare investment scenarios, minimize risk, and achieve stronger ROI." },
        { number: "04", title: "Real-Time Market Intelligence", description: "Access live data on property performance, market trends, and financial projections." },
        { number: "05", title: "Clear, Stress-Free Investing", description: "From analysis to execution, we help you make confident decisions with ease." },
      ]}
      processTitle="Process"
      processSteps={[
        {
          number: "01",
          title: "Streamlined Progress",
          description: "Our streamlined process removes paperwork and delays. Apply in minutes, get approved faster, and move forward with confidence.",
        },
        {
          number: "02",
          title: "Flexible Financing, Tailored to You",
          description: "From short-term loans to long-term funding, our diverse financing options adapt to your investment strategy and goals.",
        },
        {
          number: "03",
          title: "Reliable and Proven",
          description: "With modern underwriting technology and expert-backed insights, we ensure a smooth, transparent, and dependable funding experience every time.",
        },
        {
          number: "04",
          title: "Growth-Focused, Investor First",
          description: "We do more than fund deals. We support your long-term growth with smart capital, strategic insights, and analytical tools to maximize ROI.",
        },
      ]}
      processImage="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80"
      processImageAlt="Bright modern residential doorway facing open sky"
      ctaLabel="Apply Now"
      ctaBrandWord="Northstone"
      ctaBrandMark="®"
      ctaTagline="Smart Capital Built For Data-Driven Investors"
      ctaHref="#apply"
      showCtaCard={true}
    />
  );
}
