import { MultiLine } from "./MultiLine";

export type DomeProject = { id: string; name: string; services: string[]; cardImage: string; href: string };

type Props = {
  project: DomeProject;
  /** Dome source cards defer their image; the profile canvas loads it directly. */
  deferred?: boolean;
  className?: string;
};

export function ProjectCard({ project, deferred = false, className = "project-card" }: Props) {
  const image = deferred ? { "data-defer-src": project.cardImage } : { src: project.cardImage };
  return (
    <a className={className} data-project={project.id} href={project.href}>
      <img {...image} alt={project.name} loading="lazy" decoding="async" width={458} height={498} />
      <div className="project-caption">
        <h3>{project.name}</h3>
        <p className="project-services">
          <MultiLine lines={project.services} />
        </p>
      </div>
    </a>
  );
}
