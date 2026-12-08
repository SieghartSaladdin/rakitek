export type GarcyKeycapGlyph = "mail" | "smile" | "command" | "none";

/** Line glyphs drawn in currentColor so the lit pulse can recolour them. */
export function KeycapGlyph({ name, className }: { name: GarcyKeycapGlyph; className?: string }) {
  if (name === "mail") {
    return (
      <svg className={className} width="18" height="12.7" viewBox="0 0 18 12.7" fill="none" aria-hidden="true">
        <path d="M.42.42h17.16v11.86H.42z" stroke="currentColor" strokeWidth=".84" />
        <path d="M.42 1.44 9 6.15l8.58-4.71" stroke="currentColor" strokeWidth=".84" />
      </svg>
    );
  }
  if (name === "command") {
    return (
      <svg className={className} width="11.07" height="11.05" viewBox="0 0 11.07 11.05" fill="none" aria-hidden="true">
        <path
          d="M3.8 3.8v3.45h3.45V3.8zM3.8 3.8H2.1a1.7 1.7 0 1 1 1.7-1.7zm3.45 0V2.1a1.7 1.7 0 1 1 1.7 1.7zm0 3.45h1.7a1.7 1.7 0 1 1-1.7 1.7zM3.8 7.25v1.7a1.7 1.7 0 1 1-1.7-1.7z"
          stroke="currentColor"
          strokeWidth=".8"
        />
      </svg>
    );
  }
  if (name === "smile") {
    return (
      <svg className={className} width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M9 15.5c1.2 3 3 4.4 5 4.4s3.8-1.4 5-4.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="10.5" cy="10.5" r="1.6" fill="currentColor" />
        <circle cx="17.5" cy="10.5" r="1.6" fill="currentColor" />
        <path d="M23 3.5v5M20.8 4.8l4.4 2.4M25.2 4.8l-4.4 2.4" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }
  return null;
}
