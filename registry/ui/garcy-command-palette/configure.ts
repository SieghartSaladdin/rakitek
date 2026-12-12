import { ICONS as ASSETS } from "./assets";
import { CONTACT, FLOPPY, ICONS, MENU_PAGES, MENU_TEXT, SEARCH, SERVICES, type MenuPage, type Service } from "./content";

export type { MenuPage, Service };

/** Everything the copied menu and contact engines read: entries, services, copy and the studio's own details. */
export interface GarcyMenuData {
  pages: MenuPage[];
  /** Searchable entries (the source fetches a JSON index of projects and services). */
  index: MenuPage[];
  services: Service[];
  studio: { name: string; email: string; calendarHref: string };
  contact: { introHtml: string; successHtml: string; closing: string; heading: string };
  floppy: { letter: string; edition: [string, string]; serial: string; second: { letter: string; edition: [string, string]; href: string; label: string } };
  /** Sends the enquiry; without it the window shows its success step. */
  onSubmit?: (body: unknown) => Promise<void>;
}

export const DEMO_MENU: GarcyMenuData = {
  pages: [
    { title: "Intro", type: "Page", href: "#messages" },
    { title: "Moments", type: "Page", href: "#moments" },
    { title: "Our work", type: "Page", href: "#work" },
    { title: "The difference", type: "Page", href: "#approach" },
    { title: "The studio", type: "Page", href: "#studio" },
    { title: "Let’s talk", type: "Window", href: "#contact" },
  ],
  index: [
    { title: "Harbor Rowing Club", type: "Project", href: "#case/harbor", description: "Branding, Website design" },
    { title: "Fieldnote", type: "Project", href: "#case/fieldnote", description: "Product design" },
    { title: "Lumen Clinic", type: "Project", href: "#case/lumen", description: "Branding, Packaging" },
    { title: "Website design", type: "Service", href: "#websites" },
  ],
  services: [
    { path: "/branding", title: "Brand identity & packaging design", contactTitle: "Brand identity & packaging", budgets: ["10k–15k", "15k–25k", "25k–40k"] },
    { path: "/websites", title: "Website design", budgets: ["8k–12k", "12k–20k", "20k–35k"] },
    { path: "/apps", title: "App & SaaS product design", budgets: ["15k–25k", "25k–40k", "40k–70k"] },
    { path: "/product", title: "Brand & digital product design", contactTitle: "Brand & digital product", budgets: ["25k–40k", "40k–60k", "60k–100k"] },
  ],
  studio: { name: "varsa.studio", email: "hello@varsa.studio", calendarHref: "#call" },
  contact: {
    introHtml: "You have something that matters. We are here to take it further, with care, clarity and an outcome that makes you smile. Tell us what is on your mind and we will get back within 24 hours.<br><br><strong>Let’s make it happen.</strong>",
    successHtml: "Thank you! Your journey starts now.<br>Check your inbox in the next 24 hours. We are excited to help bring your idea to life!",
    closing: "Let’s make it happen.",
    heading: "Let’s make something unmistakable.",
  },
  floppy: { letter: "n", edition: ["JOY THROUGH DESIGN", "STUDIO ARCHIVE / 01"], serial: "NW-2026", second: { letter: "a", edition: ["DIGITAL SYSTEMS", "STUDIO ARCHIVE / 02"], href: "#archive", label: "Visit the archive" } },
};

/** Fill the data module before the engine is imported (its markup is built once, on import). */
export function configureMenu(data: GarcyMenuData) {
  MENU_PAGES.splice(0, MENU_PAGES.length, ...data.pages);
  SERVICES.splice(0, SERVICES.length, ...data.services);
  SEARCH.index = `data:application/json,${encodeURIComponent(JSON.stringify(data.index))}`;
  Object.assign(ICONS, { search: ASSETS.search, arrow: ASSETS.arrow, contactArrow: ASSETS.contactArrow, back: ASSETS.back, person: ASSETS.person, email: ASSETS.email, calendar: ASSETS.calendar });
  Object.assign(MENU_TEXT, { contactHeading: data.contact.heading, contactEmail: data.studio.email, contactLabel: `Contact ${data.studio.name}` });
  Object.assign(CONTACT, {
    error: `Your message could not be sent. Please try again, or email ${data.studio.email}.`,
    label: `Contact ${data.studio.name}`,
    calendar: data.studio.calendarHref,
    introHtml: data.contact.introHtml,
    successHtml: data.contact.successHtml,
    closing: data.contact.closing,
    post: async (_url: string, init: RequestInit) => {
      if (data.onSubmit) await data.onSubmit(JSON.parse(String(init.body)));
      return new Response("{}", { status: 200 });
    },
  });
  const f = data.floppy;
  Object.assign(FLOPPY, {
    logo: ASSETS.logo, letter: f.letter, edition: f.edition.join("<br>"), serial: f.serial,
    second: { logo: ASSETS.diskLogo, letter: f.second.letter, edition: f.second.edition.join("<br>"), href: f.second.href, label: f.second.label },
  });
}
