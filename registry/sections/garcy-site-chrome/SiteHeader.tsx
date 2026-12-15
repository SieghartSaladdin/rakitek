import type { Ref } from "react";

type Props = {
  /** Experience pages keep the header inert until the visitor enters the studio. */
  experience?: boolean;
};

export function SiteHeader({ ref, id, experience = false, labels, media }: Props & { ref?: Ref<HTMLElement>; id?: string; labels: Record<"logo" | "logoHref" | "menu" | "search" | "contact", string>; media: Record<"logo" | "profile" | "command" | "contact", string> }) {
  return (
    <header ref={ref} data-rk-garcy="" id={id} className="site-header" inert={experience || undefined}>
      <a className="logo" href={labels.logoHref} aria-label={labels.logo}>
        <img src={media.logo} alt={labels.logo} width={89} height={15} />
      </a>
      <div className="header-actions">
        <button className="profile-button" type="button" disabled={experience} aria-label={labels.menu}>
          <img src={media.profile} alt="" width={44} height={45} />
        </button>
        <button className="search-shortcut" type="button" disabled={experience} aria-label={labels.search}>
          <span className="shortcut-label">
            <img className="shortcut-command" src={media.command} alt="" width={11} height={11} />
            <span className="shortcut-control" hidden>ctrl</span>
            <span>K</span>
          </span>
        </button>
        <button className="contact" type="button" disabled={experience} aria-label={labels.contact}>
          <img src={media.contact} alt="" width={46} height={46} />
        </button>
      </div>
    </header>
  );
}
