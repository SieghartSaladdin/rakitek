"use client";

import { Fragment, useRef, type ReactNode, type RefObject } from "react";
import { ICONS } from "./assets";
import { GALLERY_IMAGES, STUDIO_PHOTO_ALT, type GalleryImage } from "./content";
import { DEMO_GALLERY } from "./demo-gallery";
import { ctx2d, reducedMotion } from "./dom";
import { useEngine } from "./scope";
import "./defaults.css";
import "./final.css";

export interface GarcyTeamMember {
  image: string;
  alt: string;
  role?: string;
  name?: string;
  /** The whole card opens this link (the source links one profile). */
  profileHref?: string;
}

export interface GarcyStudioFinaleProps {
  id?: string;
  /** Closing copy; the last paragraph is set in white. */
  copy?: string[];
  /** Title lines; `*word*` is set in the italic accent. */
  titleLines?: string[];
  /** Spinning mark under the title. */
  mark?: { src: string; alt: string };
  name?: string;
  address?: string[];
  copyright?: string;
  email?: string;
  team?: GarcyTeamMember[];
  /** Studio photos in this list (`group: "studio-photos"`) are appended to the team strip, as in the source. */
  gallery?: GalleryImage[];
  studioPhotoAlt?: string;
  ariaLabel?: string;
  teamLabel?: string;
  /** Render inside its own fixed `.stage` frame like the source. Set false inside the stage-shell template or the demo page. */
  stage?: boolean;
  /** Mount the copied engine (`final.ts`). The demo page sets false and drives it from its own orchestrator. */
  engine?: boolean;
}

const u = (id: string) => `https://images.unsplash.com/${id}?w=600&q=75&auto=format&fit=crop`;
const TEAM: GarcyTeamMember[] = [
  { image: u("photo-1494790108377-be9c29b29330"), alt: "Mira Lang", role: "Studio Manager", name: "Mira Lang" },
  { image: u("photo-1497366216548-37526070297c"), alt: "Inside the studio" },
  { image: u("photo-1507003211169-0a1dd7228f2d"), alt: "Jonas Berg", role: "Managing Director", name: "Jonas Berg", profileHref: "#studio" },
  { image: u("photo-1500648767791-00dcc994a43e"), alt: "Theo Marin", role: "Lead Designer", name: "Theo Marin" },
  { image: u("photo-1524758631624-e2822e304c36"), alt: "Studio terrace" },
];

const rich = (text: string): ReactNode => text.split(/\*([^*]+)\*/).map((part, j) => (j % 2 ? <em key={j}>{part}</em> : part));
const lines = (items: string[], render: (line: string) => ReactNode = (line) => line) =>
  items.map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {render(line)}
    </Fragment>
  ));

/** Static film grain the source story scene bakes for both scenes (used when the finale runs on its own). */
function grain() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const g = ctx2d(canvas), noise = g.createImageData(128, 128);
  for (let i = 0; i < noise.data.length; i += 4) {
    noise.data[i] = noise.data[i + 1] = noise.data[i + 2] = Math.floor(Math.random() * 256);
    noise.data[i + 3] = 255;
  }
  g.putImageData(noise, 0, 0);
  return `url("${canvas.toDataURL()}")`;
}

function GarcyStudioFinaleMarkup({
  id,
  copy = [
    "You have seen what bold looks like. You know the difference between a brand that fits and one that defines. We build for people who refuse to be forgettable, who want something they are proud of before it even launches and that stays above the average.",
    "If that’s you, let’s make it.",
  ],
  titleLines = ["The safest thing", "you can do now", "is be *unmistakable.*"],
  mark = { src: ICONS.mark, alt: "Joy through design" },
  name = "varsa.studio",
  address = ["Harbour Street 12", "10115 Berlin", "VAT: DE000000000"],
  copyright = "© 2026 varsa.studio",
  email = "hello@varsa.studio",
  team = TEAM,
  gallery = DEMO_GALLERY,
  studioPhotoAlt = "Life at the studio",
  ariaLabel = "Let’s make it",
  teamLabel = "Meet the studio. Swipe or use arrow keys.",
  stage = true,
  engine = true,
}: GarcyStudioFinaleProps) {
  const ref = useRef<HTMLElement>(null);

  useEngine(ref, (root) => {
    if (!engine) return;
    GALLERY_IMAGES.splice(0, GALLERY_IMAGES.length, ...gallery);
    STUDIO_PHOTO_ALT.text = studioPhotoAlt;
    const scene = root.matches(".final-scene") ? root : (root.querySelector<HTMLElement>(".final-scene") ?? root);
    if (!root.querySelector(".story-viewport")) scene.style.setProperty("--grain", grain());
    let cancelled = false, reset = () => {};
    import("./final").then(({ createFinal }) => {
      if (cancelled) return;
      const finale = createFinal(reducedMotion());
      reset = finale.reset;
      finale.start();
    });
    return () => { cancelled = true; reset(); };
  });

  const scene = (
    <section ref={stage ? undefined : ref} id={id} className="final-scene" aria-label={ariaLabel} tabIndex={0} aria-hidden="true" inert>
      <div className="final-copy">
        {copy.map((text, i) => (
          <p key={i}>{text}</p>
        ))}
      </div>
      <h2 className="final-title">{lines(titleLines, rich)}</h2>
      <img className="final-joy" data-defer-src={mark.src} alt={mark.alt} />
      <address className="final-address">
        <strong>{name}</strong>
        <br />
        {lines(address)}
      </address>
      <p className="final-copyright">{copyright}</p>
      <div className="team-strip" tabIndex={0} aria-label={teamLabel}>
        <div className="team-track">
          {team.map((member) => (
            <article className="team-card" key={member.image}>
              <img data-defer-src={member.image} alt={member.alt} loading="lazy" width={282} height={361} />
              {member.role && (
                <p className="team-label">
                  {member.role}
                  {member.profileHref ? (
                    <a className="tom-profile-link" href={member.profileHref} draggable={false}>
                      {member.name}
                    </a>
                  ) : (
                    <span>{member.name}</span>
                  )}
                  <a href={`mailto:${email}`}>{email}</a>
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
  if (!stage) return scene;
  return (
    <div ref={ref as RefObject<HTMLDivElement>} className="stage" data-phase="final">
      {scene}
    </div>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyStudioFinale(props: GarcyStudioFinaleProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyStudioFinaleMarkup {...props} />
    </div>
  );
}

export default GarcyStudioFinale;
