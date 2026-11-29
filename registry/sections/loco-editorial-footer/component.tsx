"use client";

import { useState, type MouseEvent } from "react";
import { LocoShuffleText } from "@registry/ui/loco-shuffle-text/component";
import { LocoNewsletterOverlay } from "@registry/ui/loco-newsletter-overlay/component";
import { CoordGlyph, DiamondGlyph, LoopAtGlyph, PhoneBoxGlyph } from "./coords-glyphs";
import {
  DEFAULT_CONTACT,
  DEFAULT_EXTERNAL,
  DEFAULT_MENU,
  DEFAULT_SOCIAL,
  type LocoFooterContact,
  type LocoFooterLink,
} from "./default-data";
import styles from "./styles.module.css";

export type { LocoFooterContact, LocoFooterLink };

export interface LocoEditorialFooterProps {
  id?: string;
  navAriaLabel?: string;
  menuHeading?: string;
  socialHeading?: string;
  externalHeading?: string;
  menuLinks?: LocoFooterLink[];
  socialLinks?: LocoFooterLink[];
  externalLinks?: LocoFooterLink[];
  languageLabel?: string;
  languageHref?: string;
  showLanguageSwitcher?: boolean;
  showCookiePreferences?: boolean;
  cookieButtonLabel?: string;
  cookieNoticeText?: string;
  cookieAcceptLabel?: string;
  blogLabel?: string;
  blogHref?: string;
  showBlogLink?: boolean;
  showNewsletter?: boolean;
  newsletterButtonLabel?: string;
  newsletterCloseLabel?: string;
  newsletterPromptLines?: [string, string];
  newsletterPlaceholder?: string;
  newsletterSubmitLabel?: string;
  showCoordinates?: boolean;
  showDecorativeGlyphs?: boolean;
  copiedMessage?: string;
  contact?: LocoFooterContact;
}

export function LocoEditorialFooter({
  id,
  navAriaLabel = "Footer navigation",
  menuHeading = "Menu",
  socialHeading = "Social",
  externalHeading = "External",
  menuLinks = DEFAULT_MENU,
  socialLinks = DEFAULT_SOCIAL,
  externalLinks = DEFAULT_EXTERNAL,
  languageLabel = "Français",
  languageHref = "#fr",
  showLanguageSwitcher = true,
  showCookiePreferences = true,
  cookieButtonLabel = "Cookie preferences",
  cookieNoticeText = "Essential session preferences are active. Analytics cookies remain disabled unless explicitly enabled.",
  cookieAcceptLabel = "Accept Necessary",
  blogLabel = "Blog",
  blogHref = "#blog",
  showBlogLink = true,
  showNewsletter = true,
  newsletterButtonLabel = "Newsletter",
  newsletterCloseLabel = "× Close",
  newsletterPromptLines = ["Give an email,", "get the newsletter"],
  newsletterPlaceholder = "name@email.com",
  newsletterSubmitLabel = "Subscribe",
  showCoordinates = true,
  showDecorativeGlyphs = true,
  copiedMessage = "Copied to clipboard!",
  contact = DEFAULT_CONTACT,
}: LocoEditorialFooterProps) {
  const [newsletterOpen, setNewsletterOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [cookieNotice, setCookieNotice] = useState(false);
  const fullEmail = `${contact.emailLocal}@${contact.emailDomain}`;

  const handleCopyEmail = async (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(fullEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${fullEmail}`;
    }
  };

  return (
    <footer id={id} className={styles.footer}>
      <nav className={styles.nav} aria-label={navAriaLabel}>
        <ul className={styles.menuListRoot}>
          <li className={`${styles.menuGroup} ${styles.menuMain}`}>
            <h2 className={styles.menuTitle}>{menuHeading}</h2>
            <ul className={styles.menuSublist}>
              {menuLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className={styles.link}
                  >
                    <LocoShuffleText text={item.label} />
                  </a>
                </li>
              ))}
              {showLanguageSwitcher && (
                <li>
                  <a href={languageHref} className={styles.link}>
                    <LocoShuffleText text={languageLabel} />
                  </a>
                </li>
              )}
            </ul>
            <div className={styles.menuCta}>
              {showCookiePreferences && (
                <button type="button" className={styles.ctaButton} onClick={() => setCookieNotice((v) => !v)}>
                  <LocoShuffleText text={cookieButtonLabel} />
                </button>
              )}
              {showBlogLink && (
                <a href={blogHref} className={styles.link}>
                  <LocoShuffleText text={blogLabel} />
                </a>
              )}
              {showNewsletter && (
                <button
                  type="button"
                  className={styles.ctaButton}
                  aria-controls={`${id ?? "loco-footer"}-newsletter`}
                  aria-expanded={newsletterOpen}
                  onClick={() => setNewsletterOpen(true)}
                >
                  <LocoShuffleText text={newsletterButtonLabel} />
                  <span aria-hidden="true"> ↓</span>
                </button>
              )}
            </div>
          </li>

          <li className={`${styles.menuGroup} ${styles.menuSocial}`}>
            <h2 className={styles.menuTitle}>{socialHeading}</h2>
            <ul className={styles.menuSublist}>
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className={styles.link}
                  >
                    <LocoShuffleText text={item.label} />
                  </a>
                </li>
              ))}
            </ul>
          </li>

          <li className={`${styles.menuGroup} ${styles.menuExternal}`}>
            <h2 className={styles.menuTitle}>{externalHeading}</h2>
            <ul className={styles.menuSublist}>
              {externalLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className={styles.link}
                  >
                    <LocoShuffleText text={item.label} />
                  </a>
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </nav>

      {cookieNotice && (
        <div className={styles.cookieBar}>
          <span>{cookieNoticeText}</span>
          <button type="button" className={styles.cookieButton} onClick={() => setCookieNotice(false)}>
            {cookieAcceptLabel}
          </button>
        </div>
      )}

      {showCoordinates && (
        <div className={styles.coords}>
          <address className={styles.address}>
            <a
              href={contact.mapsUrl ?? "#maps"}
              className={styles.coordsLink}
              target={contact.mapsUrl?.startsWith("http") ? "_blank" : undefined}
              rel={contact.mapsUrl?.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {showDecorativeGlyphs && <DiamondGlyph letter={contact.monogram} />}
              {contact.addressLine1}
              {showDecorativeGlyphs ? <CoordGlyph lat={contact.latitude} lng={contact.longitude} /> : " "}
              <span className={styles.srOnly}>&nbsp;</span>
              {contact.addressLine2}
              <br />
              {contact.city} {contact.region},{" "}
              <span className={styles.noBreak}>
                {contact.country} {contact.postalCode}
              </span>
            </a>
          </address>
          <a href={contact.phoneHref} className={styles.coordsLink}>
            {contact.telephoneLabel ?? "Telephone"} <span className={styles.srOnly}>{contact.phone}</span>
            {showDecorativeGlyphs && contact.phoneParts ? (
              <PhoneBoxGlyph area={contact.phoneParts[0]} exchange={contact.phoneParts[1]} line={contact.phoneParts[2]} />
            ) : (
              contact.phone
            )}
          </a>{" "}
          <a href={`mailto:${fullEmail}`} className={styles.coordsLink} onClick={handleCopyEmail}>
            {contact.emailLocal}
            {showDecorativeGlyphs ? <LoopAtGlyph /> : "@"}
            <span className={styles.srOnly}>@</span>
            {contact.emailDomain}
          </a>
          {copied && <span className={styles.copiedNote}>{copiedMessage}</span>}
        </div>
      )}

      <div className={styles.copyright}>{contact.copyright}</div>

      {showNewsletter && (
        <LocoNewsletterOverlay
          id={`${id ?? "loco-footer"}-newsletter`}
          isOpen={newsletterOpen}
          onClose={() => setNewsletterOpen(false)}
          closeLabel={newsletterCloseLabel}
          promptLines={newsletterPromptLines}
          placeholder={newsletterPlaceholder}
          submitLabel={newsletterSubmitLabel}
        />
      )}
    </footer>
  );
}
