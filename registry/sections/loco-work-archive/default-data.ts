export interface LocoWorkProject {
  slug: string;
  title: string;
  summary: string;
  location: string;
  year: string;
  categories: string[];
  description: string;
  thumbnailUrl?: string;
  previewImageUrl?: string;
  caseStudyHref?: string;
  websiteUrl?: string;
}

export const DEFAULT_WORK_INTRO =
  "We craft, engineer and launch digital products that accelerate growth for our partners through bold websites, cohesive brand systems and original editorial content.";

export const DEFAULT_WORK_PROJECTS: LocoWorkProject[] = [
  {
    slug: "solaris-ev",
    title: "Solaris Mobility",
    summary: "Digital Flagship",
    location: "San Francisco",
    year: "2024",
    categories: ["Digital", "Branding"],
    description: "Reimagining long-range electric travel with an interactive configurator and modular design language.",
    thumbnailUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=480&q=80",
    previewImageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    caseStudyHref: "#case-solaris",
    websiteUrl: "#site-solaris",
  },
  {
    slug: "northstar-collective",
    title: "Northstar Collective",
    summary: "Corporate Platform",
    location: "Chicago",
    year: "2024",
    categories: ["Digital", "Strategy"],
    description: "A unified editorial portfolio connecting twelve heritage consumer labels under one architecture.",
    thumbnailUrl: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=480&q=80",
    previewImageUrl: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80",
    caseStudyHref: "#case-northstar",
    websiteUrl: "#site-northstar",
  },
  {
    slug: "harbor-house",
    title: "The Harbor House",
    summary: "Hospitality Identity",
    location: "Toronto",
    year: "2023",
    categories: ["Branding", "Digital"],
    description: "Boutique hospitality identity, booking experience, and cultural calendar for a waterfront landmark.",
    thumbnailUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=480&q=80",
    previewImageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    caseStudyHref: "#case-harbor",
    websiteUrl: "#site-harbor",
  },
  {
    slug: "verve-talent",
    title: "Verve Management",
    summary: "Editorial Roster",
    location: "Montréal",
    year: "2023",
    categories: ["Digital", "Motion"],
    description: "High-speed visual directory and booking hub for an international roster of creative directors.",
    thumbnailUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=480&q=80",
    previewImageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
    caseStudyHref: "#case-verve",
  },
  {
    slug: "apex-motors",
    title: "Apex Motors",
    summary: "Launch Campaign",
    location: "Detroit",
    year: "2024",
    categories: ["Digital", "Motion", "Strategy"],
    description: "Interactive reservation launchpad and kinetic editorial storytelling for a utility vehicle revival.",
    thumbnailUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=480&q=80",
    previewImageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    caseStudyHref: "#case-apex",
    websiteUrl: "#site-apex",
  },
];
