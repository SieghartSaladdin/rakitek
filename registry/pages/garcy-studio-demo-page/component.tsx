"use client";

import { useEffect, useState } from "react";
import { GarcyStageShell } from "@registry/templates/garcy-stage-shell/component";
import { GarcySiteChrome } from "@registry/sections/garcy-site-chrome/component";
import { GarcyIntroLoader } from "@registry/sections/garcy-intro-loader/component";
import { GarcyNotificationStack } from "@registry/sections/garcy-notification-stack/component";
import { GarcyTornadoGallery } from "@registry/sections/garcy-tornado-gallery/component";
import { GarcyProjectDome } from "@registry/sections/garcy-project-dome/component";
import { GarcyApproachStory } from "@registry/sections/garcy-approach-story/component";
import { GarcyStudioFinale } from "@registry/sections/garcy-studio-finale/component";
import { GarcyCommandPalette } from "@registry/ui/garcy-command-palette/component";
import { GarcyContactWindow } from "@registry/ui/garcy-contact-window/component";
import { GARCY_STUDIO_DEMO_DATA, type GarcyStudioDemoData } from "./demo-data";

const SCENES = ["intro", "messages", "moments", "work", "approach", "studio"] as const;
type Scene = (typeof SCENES)[number];

export interface GarcyStudioDemoPageProps {
  data?: GarcyStudioDemoData;
  /** Scene shown first; a matching URL hash (#work, #studio, ...) wins. */
  initialScene?: Scene;
}

export function GarcyStudioDemoPage({ data = GARCY_STUDIO_DEMO_DATA, initialScene = "intro" }: GarcyStudioDemoPageProps) {
  const [scene, setScene] = useState<Scene>(initialScene);
  const [searchOpen, setSearchOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const read = () => {
      const hash = window.location.hash.replace("#", "");
      if ((SCENES as readonly string[]).includes(hash)) setScene(hash as Scene);
      if (hash === "contact") setContactOpen(true);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const go = (next: Scene) => {
    setScene(next);
    history.replaceState(null, "", `#${next}`);
  };
  const { brand } = data;

  return (
    <GarcyStageShell
      mode="stage"
      ariaLabel={brand.name}
      chrome={
        scene !== "intro" && (
          <GarcySiteChrome
            layout="overlay"
            logoLabel={brand.wordmark}
            logoHref="#intro"
            logoAriaLabel={`${brand.name}, replay intro`}
            commandBar={{ onSearch: () => setSearchOpen(true), onContact: () => setContactOpen(true), onMenu: () => setSearchOpen(true) }}
            tracks={data.tracks}
            sinceLabel={brand.since}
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
              else if ((SCENES as readonly string[]).includes(target)) go(target as Scene);
            }}
          />
          <GarcyContactWindow open={contactOpen} onClose={() => setContactOpen(false)} services={data.services} />
        </>
      }
    >
      {scene === "intro" && (
        <GarcyIntroLoader layout="scene" imageSrc={data.intro.imageSrc} introLines={data.intro.lines} wordmark={brand.wordmark} lottieSrc={data.intro.lottieSrc} sinceLabel={brand.since} onEnter={() => go("messages")} />
      )}
      {scene === "messages" && (
        <GarcyNotificationStack layout="scene" start="mount" title={data.messages.title} messages={data.messages.items} videoSrc={data.messages.videoSrc} posterSrc={data.messages.posterSrc} onContinue={() => go("moments")} />
      )}
      {scene === "moments" && (
        <GarcyTornadoGallery layout="scene" start="mount" images={data.moments.images} headline={["We design", { insert: "for", after: "that moment." }]} onContinue={() => go("work")} />
      )}
      {scene === "work" && <GarcyProjectDome layout="scene" projects={data.projects} onBack={() => go("moments")} onContinue={() => go("approach")} />}
      {scene === "approach" && (
        <GarcyApproachStory
          layout="scene"
          paragraphs={data.story.paragraphs}
          title={["For those", { before: "who", insert: "don’t", after: "want" }, "to play it safe."]}
          logos={data.story.logos}
          testimonials={data.story.testimonials}
          onContinue={() => go("studio")}
        />
      )}
      {scene === "studio" && (
        <GarcyStudioFinale
          layout="scene"
          copy={data.finale.copy}
          titleLines={data.finale.titleLines}
          markText={brand.since.replace(/ since \d+$/i, "")}
          studioName={brand.name}
          addressLines={data.finale.address}
          copyright={data.finale.copyright}
          team={data.finale.team}
        />
      )}
    </GarcyStageShell>
  );
}

export default GarcyStudioDemoPage;
