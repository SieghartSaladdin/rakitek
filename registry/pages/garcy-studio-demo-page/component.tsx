"use client";

import { useEffect, useRef, useState } from "react";
import { GarcyStageShell } from "@registry/templates/garcy-stage-shell/component";
import { GarcySiteChrome } from "@registry/sections/garcy-site-chrome/component";
import { GarcyCommandPalette } from "@registry/ui/garcy-command-palette/component";
import { GarcyContactWindow } from "@registry/ui/garcy-contact-window/component";
import { GARCY_STUDIO_DEMO_DATA, type GarcyStudioDemoData } from "./demo-data";
import { setupSceneInput, type ScenePhase } from "./scene-input";
import { SceneView, SCENES, type Scene, type SceneEntry, type SceneHandles } from "./scene-view";
import type { GarcyDomeProject } from "@registry/sections/garcy-project-dome/component";

export interface GarcyStudioDemoPageProps {
  data?: GarcyStudioDemoData;
  /** Scene shown first; a matching URL hash (#work, #studio, ...) wins. */
  initialScene?: Scene;
}

type Shown = { scene: Scene; key: number; entry: SceneEntry; slug?: string };
const isScene = (value: string): value is Scene => (SCENES as readonly string[]).includes(value);
/** `#case/<slug>` (or `case/<slug>`) -> slug. */
const caseSlug = (href: string) => /^#?case\/(.+)$/.exec(href)?.[1];

export function GarcyStudioDemoPage({ data = GARCY_STUDIO_DEMO_DATA, initialScene = "intro" }: GarcyStudioDemoPageProps) {
  const [shown, setShown] = useState<Shown>({ scene: initialScene, key: 0, entry: "start" });
  const [exiting, setExiting] = useState<Shown | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [disrupting, setDisrupting] = useState(false);
  /** A project tile was pressed and the dome is zooming into it. */
  const [opening, setOpening] = useState(false);
  const dataRef = useRef(data);
  dataRef.current = data;
  const handles = useRef<SceneHandles>({ stack: null, tornado: null, story: null });
  const shownRef = useRef(shown);
  shownRef.current = shown;
  const inputRef = useRef<ReturnType<typeof setupSceneInput> | null>(null);
  const exitTimer = useRef(0);
  const dialogOpen = searchOpen || contactOpen;

  /** Swap scenes; the outgoing one can stay mounted for `holdMs` (above or below by its own z-index) while it fades. */
  const go = (scene: Scene, entry: SceneEntry = "start", holdMs = 0, slug?: string) => {
    const previous = shownRef.current;
    window.clearTimeout(exitTimer.current);
    setExiting(holdMs ? previous : null);
    if (holdMs) exitTimer.current = window.setTimeout(() => setExiting(null), holdMs);
    setOpening(false);
    setShown({ scene, key: previous.key + 1, entry, slug });
    // A case page gets its own history entry, so the browser back button returns to the dome.
    const hash = slug ? `#case/${slug}` : `#${scene}`;
    if (slug && window.location.hash !== hash) history.pushState(null, "", hash);
    else history.replaceState(null, "", hash);
  };
  const openCase = (href: string) => {
    const slug = caseSlug(href);
    if (!slug || !dataRef.current.cases[slug]) return false;
    if (shownRef.current.slug !== slug) go("case", "start", 0, slug);
    return true;
  };

  useEffect(() => {
    const read = () => {
      const hash = window.location.hash.replace("#", "");
      if (openCase(hash)) return;
      if (isScene(hash) && hash !== shownRef.current.scene) go(hash);
      if (hash === "contact") setContactOpen(true);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  useEffect(() => {
    const phase = (): ScenePhase => {
      const scene = shownRef.current.scene;
      if (scene === "messages") return handles.current.stack?.isReady() ? "ready" : "arriving";
      return ({ intro: "intro", moments: "next", work: "projects", approach: "story", studio: "final", case: "case" } as const)[scene];
    };
    const input = setupSceneInput({
      phase,
      canContinueMoment: () => Boolean(handles.current.tornado?.canProceed()),
      storyAtEnd: () => Boolean(handles.current.story?.atEnd()),
      storyAtTop: () => Boolean(handles.current.story?.atTop()),
      exitIntro: () => handles.current.stack?.proceed(),
      continuePortfolio: () => handles.current.tornado?.proceed(),
      continueFinal: () => handles.current.story?.proceed(false),
      returnToTestimonials: () => {
        if (shownRef.current.scene !== "studio") return;
        go("approach", "resume");
        input.resetForward();
      },
      returnToPortfolioFromStory: () => {
        if (shownRef.current.scene === "approach") go("work", "start", 1400);
      },
    });
    inputRef.current = input;
    return input.dispose;
  }, []);

  // Like the original, the tornado imagery starts decoding as soon as the visitor enters.
  useEffect(() => {
    data.moments.images.forEach(({ src }) => {
      const image = new Image();
      image.decoding = "async";
      image.src = src;
    });
  }, [data.moments.images]);

  useEffect(() => {
    if (!dialogOpen) return;
    setDisrupting(true);
    const timer = window.setTimeout(() => setDisrupting(false), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 850);
    return () => window.clearTimeout(timer);
  }, [dialogOpen]);

  const { brand } = data;
  const transitions = {
    onEnter: () => go("messages", "fromIntro", 750),
    onReady: () => inputRef.current?.resetIntro(),
    toMoments: () => go("moments"),
    toWork: () => go("work"),
    backToMoments: () => {
      go("moments", "resume", 500);
      inputRef.current?.resetMoment();
    },
    toApproach: () => go("approach", "fromWork", 500),
    toStudio: () => go("studio"),
    pressProject: (project: GarcyDomeProject) => {
      setOpening(true);
      // Start decoding the case cover during the zoom, like the original resolves its deferred sources.
      const cover = data.cases[caseSlug(project.href) ?? ""]?.hero.coverSrc;
      if (cover) Object.assign(new Image(), { decoding: "async", src: cover });
    },
    openProject: (project: GarcyDomeProject) => {
      if (!openCase(project.href)) setOpening(false);
    },
    // Like the original closeProject: the case page goes at once and the dome starts again.
    closeCase: () => go("work"),
  };
  const onCase = shown.scene === "case" || opening;
  const view = (s: Shown, leaving: boolean) => (
    <SceneView key={`${s.scene}:${s.key}`} scene={s.scene} entry={s.entry} slug={s.slug} leaving={leaving} data={data} handles={handles} paused={dialogOpen} on={transitions} />
  );

  return (
    <GarcyStageShell
      mode="stage"
      ariaLabel={brand.name}
      spotlight={!onCase}
      spotlightTone={shown.scene === "work" ? "deep" : "soft"}
      dimmed={dialogOpen}
      disrupting={disrupting}
      chrome={
        shown.scene !== "intro" && (
          <GarcySiteChrome
            layout="overlay"
            logoLabel={brand.wordmark}
            logoHref="#messages"
            logoAriaLabel={`${brand.name}, replay intro`}
            onLogoClick={(event) => {
              event.preventDefault();
              go("messages");
            }}
            commandBar={{ onSearch: () => setSearchOpen(true), onContact: () => setContactOpen(true), onMenu: () => setSearchOpen(true) }}
            tracks={data.tracks}
            sinceLabel={brand.since}
            showSinceLabel={!onCase}
            showMotionToggle={!onCase}
          />
        )
      }
      overlays={
        <>
          <GarcyCommandPalette
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            defaultItems={data.palette.pages}
            searchableItems={data.palette.index}
            filters={[{ label: "Our work", type: "Project" }]}
            placeholder="Studio search"
            brandLabel={brand.wordmark}
            floppy={{ labelTitle: brand.wordmark, serial: "NW-2026" }}
            onSelect={(item) => {
              const target = item.href.replace("#", "");
              if (target === "contact") setContactOpen(true);
              else if (openCase(item.href)) return;
              else if (isScene(target)) go(target);
            }}
          />
          <GarcyContactWindow open={contactOpen} onClose={() => setContactOpen(false)} services={data.services} />
        </>
      }
    >
      {[...(exiting ? [view(exiting, true)] : []), view(shown, false)]}
    </GarcyStageShell>
  );
}

export default GarcyStudioDemoPage;
