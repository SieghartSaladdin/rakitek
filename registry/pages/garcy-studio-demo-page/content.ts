/** Data the copied engine reads (the source imports it from its data folder and public assets). `configureStudio` fills it before the engine is imported. */
import type { CaseStudy } from "./types";
export type MenuPage = { title: string; type: string; href: string; description?: string };
export type Service = { path: string; title: string; contactTitle?: string; budgets: string[] };

/** Fixed entries of the studio search; typing also searches `SEARCH.index` (a JSON URL, fetched once). */
export const MENU_PAGES: MenuPage[] = [];
export const SEARCH = { index: "data:application/json,[]" };
export const SERVICES: Service[] = [];

export const ICONS = { search: "", arrow: "", contactArrow: "", back: "", person: "", email: "", calendar: "" };

export const MENU_TEXT = { contactHeading: "", contactEmail: "", contactLabel: "" };

export const CONTACT = {
  /** Sends the enquiry (the source posts JSON to its own endpoint). */
  post: (url: string, init: RequestInit): Promise<Response> => fetch(url, init),
  error: "", label: "", calendar: "#", introHtml: "", successHtml: "", closing: "",
};

export const FLOPPY = { logo: "", letter: "n", edition: "", serial: "", second: { logo: "", letter: "a", edition: "", href: "#", label: "" } };

export type GalleryImage = { src: string; group: "product-mockups" | "studio-photos"; width: number; height: number };

/** Loader: images decoded during the reveal, and the wordmark (`lottie`: authored animation, `data:,` = none). */
export const ENTRY_PRELOAD: string[] = [];
export const ENTRY_LOGO = { src: "", alt: "", lottie: "data:," };
/** Still under the reel while it starts after the loader. */
export const REEL = { still: "" };
/** Notification ping (the source ships its own sound file). */
export const SOUND = { src: "data:," };

export const MESSAGES: { sender: string; text: string }[] = [];
export const PORTRAIT_SRCS: string[] = [];
export const GALLERY_IMAGES: GalleryImage[] = [];
export const STUDIO_PHOTO_ALT = { text: "" };
export const CLIENT_LOGOS: string[] = [];
export const LOGO_SRC: Record<string, string> = {};
export const VIDEO_FULL: Record<string, string> = {};
export const VIDEO_PORTRAIT: Record<string, { poster: string; loop: string }> = {};
export const CANVAS_IMAGES: Record<string, [string, number][]> = {};
export const PROJECTS: CaseStudy[] = [];
export const TRACKS = { music: "", podcast: "" };
/** Document title per scene, and the hash names used for deep links. */
export const SITE = { title: "", description: "", origin: "" };
/** Scene -> deep-link hash and title (the source maps each scene to its own site path and page metadata). */
export type SectionRoute = "opening" | "moment" | "approach" | "clients" | "testimonials" | "projects" | "studio";
export const SECTION_PAGES = {} as Record<SectionRoute, { title: string; description: string; path: string }>;
