"use client";

import type { MutableRefObject } from "react";
import { GarcyIntroLoader } from "@registry/sections/garcy-intro-loader/component";
import { GarcyNotificationStack, type GarcyNotificationStackHandle } from "@registry/sections/garcy-notification-stack/component";
import { GarcyTornadoGallery, type GarcyTornadoGalleryHandle } from "@registry/sections/garcy-tornado-gallery/component";
import { GarcyProjectDome, type GarcyDomeProject } from "@registry/sections/garcy-project-dome/component";
import { GarcyApproachStory, type GarcyApproachStoryHandle } from "@registry/sections/garcy-approach-story/component";
import { GarcyStudioFinale } from "@registry/sections/garcy-studio-finale/component";
import { CaseScene } from "./case-scene";
import type { GarcyStudioDemoData } from "./demo-data";

/** Scenes reachable by their own hash; a case page is `#case/<slug>`. */
export const SCENES = ["intro", "messages", "moments", "work", "approach", "studio"] as const;
export type Scene = (typeof SCENES)[number] | "case";
/** How a scene was entered: fresh, coming back from a later scene, or handed over from the loader / gallery. */
export type SceneEntry = "start" | "resume" | "fromIntro" | "fromWork";
export interface SceneHandles {
  stack: GarcyNotificationStackHandle | null;
  tornado: GarcyTornadoGalleryHandle | null;
  story: GarcyApproachStoryHandle | null;
}

interface SceneViewProps {
  scene: Scene;
  entry: SceneEntry;
  /** Case page shown by the `case` scene. */
  slug?: string;
  /** Outgoing scene kept mounted while it fades. */
  leaving: boolean;
  data: GarcyStudioDemoData;
  handles: MutableRefObject<SceneHandles>;
  paused: boolean;
  on: {
    onEnter: () => void;
    onReady: () => void;
    toMoments: () => void;
    toWork: () => void;
    backToMoments: () => void;
    toApproach: () => void;
    toStudio: () => void;
    pressProject: (project: GarcyDomeProject) => void;
    openProject: (project: GarcyDomeProject) => void;
    closeCase: () => void;
  };
}

/** One full-stage scene of the demo, wired to the page's scene transitions. */
export function SceneView({ scene, entry, slug, leaving, data, handles, paused, on }: SceneViewProps) {
  const { brand } = data;
  const bind = <K extends keyof SceneHandles>(key: K) => (handle: SceneHandles[K]) => {
    if (!leaving) handles.current[key] = handle;
  };
  if (scene === "intro") {
    return <GarcyIntroLoader layout="scene" imageSrc={data.intro.imageSrc} introLines={data.intro.lines} wordmark={brand.wordmark} lottieSrc={data.intro.lottieSrc} sinceLabel={brand.since} onEnter={on.onEnter} />;
  }
  if (scene === "messages") {
    return (
      <GarcyNotificationStack
        ref={bind("stack")}
        layout="scene"
        start="mount"
        title={data.messages.title}
        messages={data.messages.items}
        videoSrc={data.messages.videoSrc}
        posterSrc={data.messages.posterSrc}
        revealImageSrc={entry === "fromIntro" ? data.intro.imageSrc : undefined}
        paused={paused}
        onReady={on.onReady}
        onContinue={on.toMoments}
      />
    );
  }
  if (scene === "moments") {
    return (
      <GarcyTornadoGallery
        ref={bind("tornado")}
        layout="scene"
        start="mount"
        resume={entry === "resume"}
        images={data.moments.images}
        headline={["We design", { insert: "for", after: "that moment." }]}
        onContinue={on.toWork}
      />
    );
  }
  if (scene === "work") {
    return (
      <GarcyProjectDome
        layout="scene"
        projects={data.projects}
        visible={!leaving}
        onBack={on.backToMoments}
        onContinue={on.toApproach}
        onProjectPress={on.pressProject}
        onProjectOpen={on.openProject}
      />
    );
  }
  if (scene === "case") {
    const study = slug ? data.cases[slug] : undefined;
    return study ? <CaseScene study={study} labels={data.caseLabels} backHref="#work" onClose={on.closeCase} /> : null;
  }
  if (scene === "approach") {
    return (
      <GarcyApproachStory
        ref={bind("story")}
        layout="scene"
        resume={entry === "resume"}
        fadeIn={entry !== "fromWork"}
        visible={!leaving}
        paragraphs={data.story.paragraphs}
        title={["For those", { before: "who", insert: "don’t", after: "want" }, "to play it safe."]}
        logos={data.story.logos}
        testimonials={data.story.testimonials}
        onContinue={on.toStudio}
      />
    );
  }
  return (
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
  );
}
