import type { Ref } from "react";

/** The contact key of the source's SiteHeader tray. */
export function ContactKey({ ref, onClick, experience = false, labels, media }: { ref?: Ref<HTMLButtonElement>; onClick?: () => void; experience?: boolean; labels: { key: string }; media: Record<"profile" | "command" | "contact", string> }) {
  return (
        <button ref={ref} onClick={onClick} data-rk-garcy="" className="contact" type="button" disabled={experience} aria-label={labels.key}>
          <img src={media.contact} alt="" width={46} height={46} />
        </button>
  );
}
