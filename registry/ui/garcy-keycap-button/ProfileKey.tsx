import type { Ref } from "react";

/** The menu key of the source's SiteHeader tray. */
export function ProfileKey({ ref, onClick, experience = false, labels, media }: { ref?: Ref<HTMLButtonElement>; onClick?: () => void; experience?: boolean; labels: { key: string }; media: Record<"profile" | "command" | "contact", string> }) {
  return (
        <button ref={ref} onClick={onClick} data-rk-garcy="" className="profile-button" type="button" disabled={experience} aria-label={labels.key}>
          <img src={media.profile} alt="" width={44} height={45} />
        </button>
  );
}
