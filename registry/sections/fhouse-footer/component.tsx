"use client";

import { FhousePillButton } from "@registry/ui/fhouse-pill-button/component";
import styles from "./styles.module.css";

export interface FhouseFooterLink {
  label: string;
  href: string;
}

export interface FhouseFooterProps {
  id?: string;
  links?: FhouseFooterLink[];
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  showSecondaryCta?: boolean;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  showPrimaryCta?: boolean;
  email?: string;
  emailHref?: string;
  phone?: string;
  phoneHref?: string;
  brandWordmark?: string;
  brandMark?: string;
  featureImage?: string;
  featureImageAlt?: string;
  bannerCtaLabel?: string;
  bannerCtaHref?: string;
  showBannerCta?: boolean;
  copyrightText?: string;
  creditPrefix?: string;
  creditLabel?: string;
  creditHref?: string;
  showCredit?: boolean;
}

const DEFAULT_LINKS: FhouseFooterLink[] = [
  { label: "Programs", href: "#programs" },
  { label: "Careers", href: "#approach" },
  { label: "Contact", href: "#footer" },
];

function FooterArrow({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 5.48004L5.12878 0L30 0V24.6605L24.3272 30V17.7874C24.3272 14.8148 24.3567 12.1218 24.4182 9.70593L4.49358 29.4432L0.544933 25.124L20.4695 5.38767C18.1093 5.44982 15.4614 5.48004 12.5267 5.48004L0 5.48004Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function FhouseFooter({
  id,
  links = DEFAULT_LINKS,
  secondaryCtaLabel = "Contact Us",
  secondaryCtaHref = "#footer",
  showSecondaryCta = true,
  primaryCtaLabel = "Apply Now",
  primaryCtaHref = "#apply",
  showPrimaryCta = true,
  email = "hello@keystonecapital.co",
  emailHref = "mailto:hello@keystonecapital.co",
  phone = "(212) 555-0194",
  phoneHref = "tel:2125550194",
  brandWordmark = "Keystone",
  brandMark = "®",
  featureImage,
  featureImageAlt = "Architectural residential building render",
  bannerCtaLabel = "Keystone® Programs",
  bannerCtaHref = "#programs",
  showBannerCta = true,
  copyrightText = "© 2025 Keystone",
  creditPrefix = "Built by ",
  creditLabel = "Studio",
  creditHref = "#home",
  showCredit = true,
}: FhouseFooterProps) {
  return (
    <footer id={id} className={styles.footer}>
      <div className={styles.topBar}>
        <div className={styles.navPill}>
          {links.map((item) => (
            <a key={item.label} href={item.href} className={styles.navLink}>
              {item.label}
            </a>
          ))}
        </div>

        <div className={styles.buttons}>
          {showSecondaryCta && (
            <FhousePillButton label={secondaryCtaLabel} href={secondaryCtaHref} variant="grey" />
          )}
          {showPrimaryCta && (
            <FhousePillButton label={primaryCtaLabel} href={primaryCtaHref} variant="purple" />
          )}
        </div>
      </div>

      <div className={styles.footerFlex}>
        <div className={styles.contactStack}>
          <a href={emailHref} className={styles.contactLink}>
            {email}
          </a>
          <a href={phoneHref} className={`${styles.contactLink} ${styles.contactNoLine}`}>
            {phone}
          </a>
        </div>

        <div className={styles.wordmarkRow}>
          <span className={styles.wordmark}>{brandWordmark}</span>
          {brandMark && <span className={styles.wordmarkReg}>{brandMark}</span>}
        </div>
      </div>

      {featureImage && (
        <div className={styles.renderWrap}>
          <div className={styles.renderHeight}>
            <img src={featureImage} alt={featureImageAlt} loading="eager" className={styles.renderImg} />
          </div>
        </div>
      )}

      <div className={styles.ctaBox}>
        {showBannerCta && (
          <a href={bannerCtaHref} className={styles.ctaLink}>
            <p className={styles.ctaLabel}>{bannerCtaLabel}</p>
            <span className={styles.arrowContain}>
              <FooterArrow className={`${styles.arrow} ${styles.arrowFirst}`} />
              <FooterArrow className={`${styles.arrow} ${styles.arrowSecond}`} />
            </span>
          </a>
        )}

        <div className={styles.legalRow}>
          <p className={styles.legalCopy}>{copyrightText}</p>
          {showCredit && (
            <p className={styles.legalCopy}>
              {creditPrefix}
              <a href={creditHref} className={styles.legalLink}>
                {creditLabel}
              </a>
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
