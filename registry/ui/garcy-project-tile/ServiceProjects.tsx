import type { Ref } from "react";
import { MultiLine } from "./MultiLine";

export type CaseStudy = { slug: string; name: string; services: string[]; cardImage: string; href: string; facts?: [label: string, value: string][] };

const servicesFact = (p: CaseStudy) => p.facts?.find(([label]) => label === "Services")?.[1] ?? p.services.join(", ");

export function ServiceProjects({ ref, projects, labels }: { ref?: Ref<HTMLElement>; projects: readonly CaseStudy[]; labels: { title: string } }) {
  return (
    <section ref={ref} data-rk-garcy="" className="service-projects" aria-label={labels.title}>
      {projects.map((project) => (
        <a className="service-project service-reveal" href={project.href} key={project.slug}>
          <img
            src={project.cardImage}
            alt={`${project.name} — ${servicesFact(project)}`}
            width={821}
            height={1100}
            sizes="(max-width: 700px) 100vw, 50vw"
            loading="lazy"
            decoding="async"
          />
          <div>
            <h2>{project.name}</h2>
            <p>
              <MultiLine lines={project.services} />
            </p>
          </div>
        </a>
      ))}
    </section>
  );
}
