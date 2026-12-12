/** Data the copied engine reads (the source imports it from its data folder and public assets). The component fills it before loading the engine. */
export type MenuPage = { title: string; type: string; href: string; description?: string };
export type Service = { path: string; title: string; contactTitle?: string; budgets: string[] };

/** Fixed entries of the studio search; typing also searches `SEARCH.index` (a JSON URL, fetched once). */
export const MENU_PAGES: MenuPage[] = [];
export const SEARCH = { index: "data:application/json,[]" };
export const SERVICES: Service[] = [];

export const ICONS = { search: "", arrow: "", contactArrow: "", back: "", person: "", email: "", calendar: "" };

export const MENU_TEXT = {
  close: "Close studio search", placeholder: "Studio search", filters: [["Project", "Our work"], ["Service", "Services"]] as [string, string][],
  suggestions: "Suggestions", eject: "more discs coming soon", rotate: "Drag to rotate", choose: "CHOOSE YOUR DISK", back: "Back to search",
  contactHeading: "", contactEmail: "", contactLabel: "",
};

export const CONTACT = {
  /** Sends the enquiry (the source posts JSON to its own endpoint). */
  post: (url: string, init: RequestInit): Promise<Response> => fetch(url, init),
  error: "", label: "", calendar: "#", introHtml: "", successHtml: "", closing: "",
  steps: { details: "Start with your details", mandatory: "* Mandatory, thanks", name: "Your name*", email: "Your email*", call: "Book a call", next: "Continue", interest: "what are you interested in?", budget: "what’s your budget for", note: "Describe your project", optional: "Optional", notePlaceholder: "What do you have in mind?", send: "Send and Smile", back: "Back", enter: "Enter" },
};

export const FLOPPY = { logo: "", letter: "n", edition: "", serial: "", second: { logo: "", letter: "a", edition: "", href: "#", label: "" } };
