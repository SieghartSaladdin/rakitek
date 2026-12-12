export type ImageMedia = {
  kind: "image";
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  position?: string;
};

export type VideoMedia = {
  kind: "video";
  src: string;
  poster?: string;
  label: string;
  width: number;
  height: number;
  position?: string;
};

export type Media = ImageMedia | VideoMedia;

export type CaseBlock =
  | { type: "wide"; media: Media }
  | { type: "panel"; text: string; heading?: string; light?: boolean }
  | { type: "paragraph"; text: string }
  | { type: "row"; variant: string; blocks: CaseBlock[] };

export type Fact = [label: string, value: string];

export type CaseLogo = {
  background: string | null;
  src?: string;
  alt?: string;
  width?: string | null;
  text?: string;
};

export type ProjectMeta = {
  title: string;
  description: string;
  image: string;
  indexable: boolean;
};

export type CaseStudy = {
  slug: string;
  /** Gallery id used by the original dome (`data-project`). */
  id: string;
  name: string;
  services: string[];
  cardImage: string;
  meta: ProjectMeta;
  title: string;
  subtitle: string;
  cover: Media;
  intro: string;
  facts: Fact[];
  logo: CaseLogo;
  blocks: CaseBlock[];
  closing: string;
  footerFacts: Fact[];
  credits?: Fact[];
};
