import { LocoWorkArchive } from "./component";
import { DEFAULT_WORK_INTRO, DEFAULT_WORK_PROJECTS } from "./default-data";

export default function Preview() {
  return (
    <LocoWorkArchive
      id="preview-work-archive"
      intro={DEFAULT_WORK_INTRO}
      projects={DEFAULT_WORK_PROJECTS}
      showFilters={true}
      allFilterLabel="All"
      allFilterHeading="All projects"
      closeFilterLabel="× Close"
      caseStudyLabel="Case Study"
      visitWebsiteLabel="Visit website"
      openRowPrefix="Open"
      closeRowPrefix="Close"
      rowPreviewSuffix="preview"
      initialOpenSlug={null}
    />
  );
}
