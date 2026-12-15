import { PROJECTS, SECTION_PAGES, SITE, type SectionRoute } from "./content";

/** Gallery id (data-project) -> URL slug. */
export const PROJECT_SLUGS: Record<string, string> = Object.fromEntries(PROJECTS.map((p) => [p.id, p.slug]));
export const PROJECT_NAMES: Record<string, string> = Object.fromEntries(PROJECTS.map((p) => [p.slug, p.name]));

export const SECTION_ROUTES = ["loader", "opening", "moment", "approach", "clients", "testimonials", "projects", "studio"];
const slugs = Object.values(PROJECT_SLUGS);

export function readRoute(hash: string, pathname = "/"): string {
  const project = hash.match(/^#case\/([^/]+)\/?$/);
  if (project && slugs.includes(project[1])) return `project/${project[1]}`;
  const clean = (p: string) => p.replace(/\/$/, "");
  const section = (Object.keys(SECTION_PAGES) as SectionRoute[]).find((key) => clean(SECTION_PAGES[key].path) === clean(hash));
  if (section) return section;
  const route = hash.replace(/^#\/?/, "");
  const known = SECTION_ROUTES.includes(route) || (route.startsWith("project/") && slugs.includes(route.slice(8)));
  return known ? route : "loader";
}

type Meta = { title: string; description: string; path: string; image?: string; indexable?: boolean };

export function routeMeta(route: string): Meta {
  const slug = route.startsWith("project/") ? route.slice(8) : null;
  const project = slug ? PROJECTS.find((p) => p.slug === slug) : undefined;
  if (project) return { ...project.meta, path: `#case/${project.slug}` };
  const section = SECTION_PAGES[route as SectionRoute];
  return section ?? { title: SITE.title, description: SITE.description, path: "/" };
}

/** Mirror the current scene in the URL hash and the document title (no Next router round-trip). */
export function updateRoute(route: string, push = false) {
  const meta = routeMeta(route);
  const url = meta.path !== "/" ? meta.path : `/#/${route}`;
  if (location.hash !== url) history[push ? "pushState" : "replaceState"](history.state, "", url);
  document.title = meta.title;
}
