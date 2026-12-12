import { PROJECTS, SITE } from "./content";

// Same exports as the source's routes.ts. The source maps scenes to its own site paths (/projects/, /studio/,
// /projects/<slug>/) and page metadata; inside a host page every scene is a hash instead (#work, #case/<slug>).

/** Gallery id (data-project) -> URL slug. */
export const PROJECT_SLUGS: Record<string, string> = new Proxy({}, { get: (_, id: string) => PROJECTS.find((p) => p.id === id)?.slug });
export const PROJECT_NAMES: Record<string, string> = new Proxy({}, { get: (_, slug: string) => PROJECTS.find((p) => p.slug === slug)?.name });

export const SECTION_ROUTES = ["loader", "opening", "moment", "approach", "clients", "testimonials", "projects", "studio"];
const HASHES: Record<string, string> = { opening: "messages", moment: "moments", projects: "work", approach: "approach", clients: "clients", testimonials: "testimonials", studio: "studio" };

export function readRoute(hash: string, _pathname = "/"): string {
  const name = hash.replace(/^#\/?/, "");
  const slug = /^case\/(.+)$/.exec(name)?.[1];
  if (slug && PROJECTS.some((p) => p.slug === slug)) return `project/${slug}`;
  return Object.keys(HASHES).find((route) => HASHES[route] === name) ?? "loader";
}

/** Mirror the current scene in the URL hash and the document title (no router round-trip). */
export function updateRoute(route: string, push = false) {
  const slug = route.startsWith("project/") ? route.slice(8) : null;
  const hash = slug ? `#case/${slug}` : `#${HASHES[route] ?? route}`;
  if (location.hash !== hash) history[push ? "pushState" : "replaceState"](history.state, "", hash);
  const project = slug ? PROJECTS.find((p) => p.slug === slug) : undefined;
  if (SITE.title) document.title = project?.meta.title ?? SITE.title;
}
