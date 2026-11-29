import { LocoBlendHeader } from "./component";

export default function Preview() {
  return (
    <div style={{ minHeight: "180px", position: "relative" }}>
      <LocoBlendHeader
        id="preview-blend-header"
        brandName="Meridian"
        brandSuffix="®"
        brandHref="#top"
        links={[
          { label: "Work", href: "#work" },
          { label: "Agency", href: "#agency" },
          { label: "Careers", href: "#careers" },
          { label: "Store", href: "#store" },
        ]}
        cta={{ label: "Let's talk", href: "#contact" }}
        showCta={true}
        showEmblem={true}
        blendOverHero={false}
        hiddenOnScroll={false}
        menuOpenLabel="Menu"
        menuCloseLabel="Close"
        navAriaLabel="Main navigation"
        mobileNavAriaLabel="Mobile navigation"
        languageLabel="Français"
        languageHref="#fr"
        showLanguageSwitcher={true}
        locationLabel="Montréal, Quebec"
        locationCode="MTL"
      />
    </div>
  );
}
