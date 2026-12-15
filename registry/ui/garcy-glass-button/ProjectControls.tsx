/** The gallery navigation subtree of the source's ProjectsDome. */
export function ProjectControls({ labels, media }: { labels: Record<"nav" | "back" | "next", string>; media: Record<"back" | "forward", string> }) {
  return (
      <nav className="project-controls" aria-label={labels.nav}>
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
