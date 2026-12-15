import type { MouseEvent, Ref } from "react";

/** The key tray subtree of the source's SiteHeader. */
export function HeaderActions({ ref, onClick, experience = false, labels, media }: { ref?: Ref<HTMLDivElement>; onClick?: (event: MouseEvent<HTMLElement>) => void; experience?: boolean; labels: Record<"menu" | "search" | "contact", string>; media: Record<"profile" | "command" | "contact", string> }) {
  return (
      <div ref={ref} onClick={onClick} data-rk-garcy="" className="header-actions">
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
  );
}
