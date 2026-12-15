import type { RefObject } from "react";
import { GarcyStageShell } from "@registry/templates/garcy-stage-shell/component";
import { AudioControls, EntryScene, FinalScene, MomentScene, OpeningScene, ProjectsDome, SiteHeader, StoryScene, useSite, VideoDialog } from "./scenes";
// After the scenes: the case stylesheet restyles `.case-return` after the shared back-pill rule the story also carries.
import { CaseStudies } from "./CaseStudies";

type Props = {
  /** Server-rendered case study for /projects/[slug]/ (painted before the engine boots). */
  projectSlug?: string;
  /** Mirrors the original `<html data-section|data-project>` hint for pre-boot CSS. */
  section?: string;
};

/** The single-stage cinematic site. Every route of this group renders the same stage. */
export function Experience({ ref, projectSlug }: Props & { ref?: RefObject<HTMLElement | null> }) {
  const SITE = useSite();
  return (
    <>
      <GarcyStageShell stageRef={ref} phase="loading" engine={false} chrome={<><SiteHeader experience /><AudioControls /></>}>
        <EntryScene />
        <MomentScene />
        <CaseStudies activeSlug={projectSlug} />
        <StoryScene />
        <ProjectsDome />
        <FinalScene />
        <p className="joy-label">{SITE.since}</p>
        <OpeningScene />
      </GarcyStageShell>
      <VideoDialog />
    </>
  );
}
