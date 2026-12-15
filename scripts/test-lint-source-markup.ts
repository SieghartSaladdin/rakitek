import assert from "node:assert/strict";
import path from "node:path";
import type { ImportLintIssue } from "./lint-imports";
import { compareCopy } from "./lint-source-parity";
import { checkSourceMarkup, ownWrapperLines } from "./lint-source-markup";

type MakeFixture = (files: Record<string, string>) => { root: string; cleanup: () => void };

const SOURCE_TSX = [
  'import { PROJECTS } from "@/data/projects";',
  'import { ProjectCard } from "../shared/ProjectCard";',
  "export function ProjectsDome() {",
  "  return (",
  '    <section className="projects" aria-label="Selected projects" tabIndex={0}>',
  '      <h2 className="sr-only">Selected projects</h2>',
  '      <p id="dome-help" className="sr-only">',
  "        Drag or scroll in any direction to explore the gallery. Home",
  "        resets the view.",
  "      </p>",
  "      {PROJECTS.map((project) => (",
  "        <ProjectCard key={project.slug} project={project} deferred />",
  "      ))}",
  '      <button className="projects-back" type="button">',
  '        <img src="/assets/projects/arrow-back.svg" alt="" width={10} height={10} />',
  "        Back",
  "      </button>",
  "    </section>",
  "  );",
  "}",
].join("\n");

/** Case 11: markup copies. Text/media -> props passes; fat wrappers and undeclared same-name files fail. */
export function testSourceMarkup(makeFixture: MakeFixture) {
  const copyTsx = SOURCE_TSX.replace('import { PROJECTS } from "@/data/projects";', 'import type { DomeLabels } from "./types";')
    .replace("export function ProjectsDome() {", "export function ProjectsDome({ projects, labels }: { projects: Project[]; labels: DomeLabels }) {")
    .replace('aria-label="Selected projects"', "aria-label={labels.title}")
    .replace(">Selected projects<", ">{labels.title}<")
    .replace("        Drag or scroll in any direction to explore the gallery. Home\n        resets the view.", "        {labels.help}")
    .replace("{PROJECTS.map(", "{projects.map(")
    .replace('src="/assets/projects/arrow-back.svg"', "src={labels.backIcon}")
    .replace("        Back\n", "        {labels.back}\n");
  const ok = compareCopy(copyTsx, SOURCE_TSX, true);
  assert.ok(ok.ratio >= 0.85 && ok.numberDrift.length === 0, `markup copy should pass: ${JSON.stringify(ok)}`);
  const pathToProp = compareCopy(
    '<img src={media.back} alt="" width={10} />\n<a href={project.href}>x</a>\n<a href={to}>y</a>',
    '<img src="/assets/a.svg" alt="" width={10} />\n<a href={`/projects/${project.slug}/`}>x</a>\n<a href="/contact/">y</a>',
    true,
  );
  assert.equal(pathToProp.ratio, 1, `src/href literal -> prop must count as allowed: ${JSON.stringify(pathToProp)}`);
  const root = compareCopy(
    '<button ref={ref} className="story-continue" type="button" aria-label={labels.go} data-rk-garcy="" onClick={onClick}>x</button>',
    '<button className="story-continue" type="button" aria-label="Continue">x</button>',
    true,
  );
  assert.equal(root.ratio, 1, `ref/handlers/data-rk-* on a copied root are allowed: ${JSON.stringify(root)}`);
  const videoSrc = [
    'const FULL: Record<string, string> = {', '  andy: "/assets/andy-full.mp4",', "};",
    "export function testimonialVideo(id: string) {", "  return FULL[id];", "}",
    "export function setup(root: ParentNode = document) {",
    "  root.querySelectorAll<HTMLVideoElement>(\"video[data-person]\").forEach((video) => {",
    "    const id = video.dataset.person;", "    video.poster = `/assets/${id}-poster.webp`;", "    video.src = `/assets/${id}-loop.mp4`;", "  });", "}",
  ].join("\n");
  const videoCopy = [
    'import { VIDEO_FULL as FULL, VIDEO_PORTRAIT } from "./content";',
    "export function testimonialVideo(id: string) {", "  return FULL[id];", "}",
    "export function setup(root: ParentNode = scope.root) {",
    "  root.querySelectorAll<HTMLVideoElement>(\"video[data-person]\").forEach((video) => {",
    "    const id = video.dataset.person;", "    video.poster = VIDEO_PORTRAIT[id].poster;", "    video.src = VIDEO_PORTRAIT[id].loop;", "  });", "}",
  ].join("\n");
  const video = compareCopy(videoCopy, videoSrc);
  assert.ok(video.ratio >= 0.85 && !video.numberDrift.length, `media data -> parameters should pass: ${JSON.stringify(video)}`);
  const resized = compareCopy(copyTsx.replace("width={10}", "width={12}"), SOURCE_TSX, true);
  assert.ok(resized.numberDrift.length > 0, "changed size in markup must still be caught");

  const thin = ['"use client";', 'import { useRef } from "react";', "export interface P {", "  a?: string;", "}", "export function W({", '  a = "x",', "}: P) {", "  const ref = useRef(null);", "  return <div ref={ref}>{a}</div>;", "}"].join("\n");
  assert.equal(ownWrapperLines(thin), 3);
  const fat = thin.replace("  return", Array.from({ length: 45 }, (_, i) => `  const v${i} = ${i};`).join("\n") + "\n  return");
  const fx = makeFixture({
    "src-projects/demo-site/src/engine/menu-markup.ts": "export const m = 1;\n",
    "registry/ui/thin-ok/meta.json": JSON.stringify({ id: "thin-ok", sourceRef: "demo-site", copiedFrom: [{ file: "menu-markup.ts", source: "src/engine/menu-markup.ts" }] }),
    "registry/ui/thin-ok/component.tsx": thin,
    "registry/ui/thin-ok/menu-markup.ts": "export const m = 1;\n",
    "registry/ui/fat-wrapper/meta.json": JSON.stringify({ id: "fat-wrapper", sourceRef: "demo-site", copiedFrom: [] }),
    "registry/ui/fat-wrapper/component.tsx": fat,
    "registry/ui/fat-wrapper/menu-markup.ts": "export const rebuilt = 2;\n",
    "registry/ui/legacy-one/meta.json": JSON.stringify({ id: "legacy-one", sourceRef: "demo-site" }),
    "registry/ui/legacy-one/component.tsx": fat,
  });
  try {
    const issues: ImportLintIssue[] = [];
    checkSourceMarkup(fx.root, issues, { sourceBase: path.join(fx.root, "src-projects"), legacy: ["legacy-one"] });
    const got = issues.map((i) => `${i.rule}@${i.file.split("/").slice(2).join("/")}`).sort();
    assert.deepEqual(got, ["rakitek/copy-same-name@fat-wrapper/menu-markup.ts", "rakitek/thin-wrapper@fat-wrapper/component.tsx"], `Unexpected markup issues: ${JSON.stringify(issues)}`);
  } finally {
    fx.cleanup();
  }
}
