export type GarcyCaseMedia =
  | { kind: "image"; src: string; alt: string; position?: string }
  | { kind: "video"; src: string; poster?: string; label: string; position?: string };

export type GarcyCaseBlock =
  | { type: "wide"; media: GarcyCaseMedia }
  | { type: "panel"; text: string; heading?: string; light?: boolean }
  | { type: "paragraph"; text: string }
  | { type: "row"; variant?: "text-left" | "text-right" | "portraits" | "compact" | "even"; blocks: GarcyCaseBlock[] };

export type GarcyCaseFact = [label: string, value: string];
