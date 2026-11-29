export interface LocoFooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface LocoFooterContact {
  monogram?: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  region: string;
  country: string;
  postalCode: string;
  latitude?: string;
  longitude?: string;
  mapsUrl?: string;
  telephoneLabel?: string;
  phone: string;
  phoneHref: string;
  phoneParts?: [string, string, string];
  emailLocal: string;
  emailDomain: string;
  copyright: string;
}

export const DEFAULT_MENU: LocoFooterLink[] = [
  { label: "Work", href: "#work" },
  { label: "Agency", href: "#agency" },
  { label: "Careers", href: "#careers" },
  { label: "Let's talk", href: "#contact" },
  { label: "Privacy", href: "#privacy" },
];

export const DEFAULT_SOCIAL: LocoFooterLink[] = [
  { label: "Instagram", href: "#instagram" },
  { label: "Twitter", href: "#twitter" },
  { label: "LinkedIn", href: "#linkedin" },
  { label: "Behance", href: "#behance" },
  { label: "GitHub", href: "#github" },
];

export const DEFAULT_EXTERNAL: LocoFooterLink[] = [
  { label: "Store", href: "#store" },
  { label: "Motion Kit", href: "#motion-kit" },
  { label: "Annual trips", href: "#retreats" },
  { label: "Archive", href: "#archive" },
];

export const DEFAULT_CONTACT: LocoFooterContact = {
  monogram: "M",
  addressLine1: "420",
  addressLine2: "Saint-Paul Ouest",
  city: "Montréal",
  region: "(QC)",
  country: "Canada",
  postalCode: "H2Y 2A7",
  latitude: "45.5017",
  longitude: "73.5540",
  mapsUrl: "#maps",
  telephoneLabel: "Telephone",
  phone: "+1 514 555 0192",
  phoneHref: "tel:+15145550192",
  phoneParts: ["514", "555", "0192"],
  emailLocal: "hello",
  emailDomain: "meridian.studio",
  copyright: "©2026",
};
