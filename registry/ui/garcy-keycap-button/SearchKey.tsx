import type { Ref } from "react";

/** The search shortcut key of the source's SiteHeader tray. */
export function SearchKey({ ref, onClick, experience = false, labels, media }: { ref?: Ref<HTMLButtonElement>; onClick?: () => void; experience?: boolean; labels: { key: string }; media: Record<"profile" | "command" | "contact", string> }) {
  return (
        <button ref={ref} onClick={onClick} data-rk-garcy="" className="search-shortcut" type="button" disabled={experience} aria-label={labels.key}>
          <span className="shortcut-label">
            <img className="shortcut-command" src={media.command} alt="" width={11} height={11} />
            <span className="shortcut-control" hidden>ctrl</span>
            <span>K</span>
          </span>
        </button>
  );
}
