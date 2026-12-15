import type { MouseEvent, Ref } from "react";

/** The gallery navigation subtree of the source's ProjectsDome. */
export function ProjectControls({ ref, onClick, labels, media }: { ref?: Ref<HTMLElement>; onClick?: (event: MouseEvent<HTMLElement>) => void; labels: Record<"nav" | "back" | "next", string>; media: Record<"back" | "forward", string> }) {
  return (
      <nav ref={ref} onClick={onClick} data-rk-garcy="" className="project-controls" aria-label={labels.nav}>
        <button className="projects-back" type="button">
          <img src={media.back} alt="" width={10} height={10} />
          {labels.back}
        </button>
        <button className="projects-next" type="button">
          {labels.next}
          <img src={media.forward} alt="" width={10} height={10} />
        </button>
      </nav>
  );
}
