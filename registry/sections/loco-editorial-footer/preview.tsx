import { LocoEditorialFooter } from "./component";

export default function Preview() {
  return (
    <div style={{ display: "flow-root", backgroundColor: "var(--rk-bg)" }}>
      <LocoEditorialFooter
      id="preview-editorial-footer"
      navAriaLabel="Footer navigation"
      menuHeading="Menu"
      socialHeading="Social"
      externalHeading="External"
      menuLinks={[
        { label: "Work", href: "#work" },
        { label: "Agency", href: "#agency" },
        { label: "Careers", href: "#careers" },
        { label: "Let's talk", href: "#contact" },
        { label: "Privacy", href: "#privacy" },
      ]}
      socialLinks={[
        { label: "Instagram", href: "#instagram" },
        { label: "Twitter", href: "#twitter" },
        { label: "LinkedIn", href: "#linkedin" },
        { label: "Behance", href: "#behance" },
        { label: "GitHub", href: "#github" },
      ]}
      externalLinks={[
        { label: "Store", href: "#store" },
        { label: "Motion Kit", href: "#motion-kit" },
        { label: "Annual trips", href: "#retreats" },
        { label: "Archive", href: "#archive" },
      ]}
      languageLabel="Français"
      languageHref="#fr"
      showLanguageSwitcher={true}
      showCookiePreferences={true}
      cookieButtonLabel="Cookie preferences"
      cookieNoticeText="Essential session preferences are active. Analytics cookies remain disabled unless explicitly enabled."
      cookieAcceptLabel="Accept Necessary"
      blogLabel="Blog"
      blogHref="#blog"
      showBlogLink={true}
      showNewsletter={true}
      newsletterButtonLabel="Newsletter"
      newsletterCloseLabel="× Close"
      newsletterPromptLines={["Give an email,", "get the newsletter"]}
      newsletterPlaceholder="name@email.com"
      newsletterSubmitLabel="Subscribe"
      showCoordinates={true}
      showDecorativeGlyphs={true}
      copiedMessage="Copied to clipboard!"
      contact={{
        monogram: "M",
        addressLine1: "420",
        addressLine2: "Saint-Paul Ouest",
        city: "Montréal",
        region: "(QC)",
        country: "Canada",
        postalCode: "H2Y 2A7",
        latitude: "45.5017",
        longitude: "73.5540",
        mapsUrl: "#maps",
        telephoneLabel: "Telephone",
        phone: "+1 514 555 0192",
        phoneHref: "tel:+15145550192",
        phoneParts: ["514", "555", "0192"],
        emailLocal: "hello",
        emailDomain: "meridian.studio",
        copyright: "©2026",
      }}
      />
    </div>
  );
}
