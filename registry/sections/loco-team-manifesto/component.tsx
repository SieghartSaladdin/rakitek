"use client";

import { LocoRuledButton } from "@registry/ui/loco-ruled-button/component";
import { TeamCanvas, type LocoTeamMember } from "./team-canvas";
import styles from "./styles.module.css";

export interface LocoManifestoCta {
  label: string;
  href: string;
  icon?: string;
  external?: boolean;
}

export interface LocoTeamManifestoProps {
  id?: string;
  headline?: string;
  showHeadlineMarks?: boolean;
  captionLines?: [string, string];
  showCaption?: boolean;
  body?: string;
  ctas?: LocoManifestoCta[];
  members?: LocoTeamMember[];
  backdropImage?: string;
  canvasAriaLabelPrefix?: string;
  canvasAriaLabelHint?: string;
}

const DEFAULT_MEMBERS: LocoTeamMember[] = [
  { name: "Claire Moreau", role: "Creative Director" },
  { name: "David Chen", role: "Design Lead" },
  { name: "Nadia Ouellet", role: "Technical Director" },
  { name: "Tomasz Kowalski", role: "Motion Designer" },
];

const DEFAULT_CTAS: LocoManifestoCta[] = [
  { label: "Agency", href: "#agency", icon: "→" },
  { label: "Careers", href: "#careers", icon: "→" },
];

export function LocoTeamManifesto({
  id,
  headline = "Design and code are only tools of expression. What sets us and our work apart is people. We're a small group of creative thinkers who craft bespoke digital-first brand identities and experiences, tailor-made for you and your audience.",
  showHeadlineMarks = true,
  captionLines = ["Always looking", "for top shelf talent"],
  showCaption = true,
  body = "From strategy to deployment and maintenance, we're the ultimate digital one-stop shop. Over the past 15 years, our studio has become a go-to for meaningful, inventive, results-driven digital experiences, web design and branding. Freshness guaranteed.",
  ctas = DEFAULT_CTAS,
  members = DEFAULT_MEMBERS,
  backdropImage,
  canvasAriaLabelPrefix = "Team showcase",
  canvasAriaLabelHint = "click to cycle team members",
}: LocoTeamManifestoProps) {
  return (
    <section id={id} className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.headline}>
          {showHeadlineMarks && (
            <span aria-hidden="true" className={`${styles.inlineMark} ${styles.markLead}`}>
              <svg
                className={styles.markSvg}
                viewBox="0 0 28 28"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <rect x="3" y="3" width="22" height="22" />
                <path d="M3 14h22M14 3v22" />
              </svg>
            </span>
          )}
          {headline}
          {showHeadlineMarks && (
            <span aria-hidden="true" className={`${styles.inlineMark} ${styles.markTrail}`}>
              <svg
                className={styles.markSvg}
                viewBox="0 0 64 28"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M4 22L20 6M8 6h12v12" />
                <line x1="28" y1="6" x2="60" y2="6" />
                <circle cx="36" cy="18" r="6" />
                <circle cx="52" cy="18" r="6" />
              </svg>
            </span>
          )}
        </div>

        <div className={styles.grid}>
          <div className={styles.visualCol}>
            <TeamCanvas
              members={members}
              backdropImage={backdropImage}
              ariaLabelPrefix={canvasAriaLabelPrefix}
              ariaLabelHint={canvasAriaLabelHint}
            />
            {showCaption && (
              <span className={styles.caption}>
                {captionLines.map((line) => (
                  <span key={line} className={styles.captionLine}>
                    {line}
                  </span>
                ))}
              </span>
            )}
          </div>

          <div className={styles.copyCol}>
            <p className={styles.body}>{body}</p>
            <div className={styles.ctaGrid}>
              <div className={styles.ctaStack}>
                {ctas.map((cta) => (
                  <div key={cta.label} className={styles.ctaWrap}>
                    <LocoRuledButton
                      label={cta.label}
                      href={cta.href}
                      icon={cta.icon ?? "→"}
                      external={cta.external}
                      fullWidth
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
