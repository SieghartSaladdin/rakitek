"use client";

import { FhouseAboutStats } from "./component";

export default function FhouseAboutStatsPreview() {
  return (
    <FhouseAboutStats
      id="preview-about-stats"
      leadLineOne="Whether you're a seasoned investor or new to real estate,"
      brandWord="Keystone"
      brandMark="®"
      leadLineTwo="delivers flexible capital, data-backed insights"
      leadLineThree="and expert guidance, helping you invest with confidence."
      subheadTitle="Direct Capital, Broad Market Opportunities."
      subheadBody="Our team pairs deep real estate underwriting expertise with modern analytical tools, elevating investment property financing across every market cycle."
      pillarsLeft={[
        { number: "01", title: "On-Demand Capital, Anytime" },
        { number: "02", title: "Tailored Financing for Every Deal" },
      ]}
      pillarsRight={[
        { number: "03", title: "Funding Solutions, Coast to Coast" },
        { number: "04", title: "Designed for Long-Term Growth" },
      ]}
      topCtaLabel="Apply Now"
      topCtaHref="#apply"
      showTopCta={true}
      featureImage="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80"
      featureImageAlt="Modern brick and timber architectural home"
      stats={[
        { value: "18", label: "Custom Loan Products", variant: "purple", offset: "none" },
        { value: "99%", label: "Client Success Rate", variant: "blue", offset: "mid" },
        { value: "$25B", label: "In Lending Experience", variant: "mint", offset: "right" },
        { value: "10", label: "Days Average Close Time", variant: "charcoal", offset: "none" },
        { value: "01", label: "Mission", variant: "concrete", offset: "mid" },
      ]}
      showStats={true}
      ratesIntroTitle="Our Offerings"
      ratesIntroBody="With interest rates as low as 9.50% for bridge financing and 6.50% for 30 year loans, we offer solutions tailored to your investment financing needs."
      rates={[
        { whole: "9.", startDecimals: 99, endDecimals: 50, suffix: "%", label: "Bridge Financing" },
        { whole: "6.", startDecimals: 99, endDecimals: 50, suffix: "%", label: "30 Year Loans" },
      ]}
      showRates={true}
      bottomCtaLabel="Contact Us"
      bottomCtaHref="#footer"
      showBottomCta={true}
    />
  );
}
