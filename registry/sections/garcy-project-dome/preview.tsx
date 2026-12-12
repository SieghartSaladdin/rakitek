"use client";

import { GarcyProjectDome } from "./component";
import { DEMO_PROJECTS } from "./demo-projects";

export default function GarcyProjectDomePreview() {
  return (
    <>
      <div style={{ position: "fixed", inset: 0, background: "var(--rk-paper)" }} />
      <GarcyProjectDome
        id="work"
        projects={DEMO_PROJECTS}
        title="Selected projects"
        helpText="Drag or scroll in any direction to explore the infinite project gallery. Arrow keys move the gallery. Home resets the view. Use Back to return to the tornado."
        navLabel="Project gallery navigation"
        backLabel="Back"
        nextLabel="Continue"
        stage={true}
        engine={true}
        onBack={undefined}
        onNext={undefined}
        onOpenProject={undefined}
      />
    </>
  );
}
