import assert from "node:assert/strict";
import path from "node:path";
import type { ImportLintIssue } from "./lint-imports";
import { checkSourceParity } from "./lint-source-parity";

type MakeFixture = (files: Record<string, string>) => { root: string; cleanup: () => void };

/** Case 9: source-parity. Copies must come from the REA source; only allowed edits are normalised away. */
export function testSourceParity(makeFixture: MakeFixture) {
{
  const SRC = [
    'import { ease } from "../dom";',
    "// Reveal the headline.",
    "export function reveal(el: HTMLElement) {",
    '  const box = document.querySelector(".headline");',
    '  el.style.color = "#f3ff47";',
    '  el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 850, easing: "cubic-bezier(.16,1,.3,1)" });',
    "  return box;",
    "}",
  ].join("\n");
  const faithful = [
    'import { ease } from "./dom";',
    "export function reveal(el: HTMLElement, root: HTMLElement) {",
    "  const box = root.querySelector('.headline');",
    '  el.style.color = "var(--rk-highlight)";',
    '  el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 850, easing: "cubic-bezier(.16,1,.3,1)" });',
    "  return box;",
    "}",
  ].join("\n");
  const meta = (id: string, file = "reveal.ts") =>
    JSON.stringify({ id, sourceRef: "demo-site", copiedFrom: [{ file, source: "src/reveal.ts" }] });
  const wrapper = 'import { reveal } from "./reveal";\nexport const C = () => reveal;\n';
  const fx = makeFixture({
    "src-projects/demo-site(done)/src/reveal.ts": SRC,
    "registry/ui/legacy-atom/meta.json": JSON.stringify({ id: "legacy-atom", sourceRef: "demo-site" }),
    "registry/ui/new-rewrite/meta.json": JSON.stringify({ id: "new-rewrite", sourceRef: "demo-site" }),
    "registry/ui/copy-ok/meta.json": meta("copy-ok"),
    "registry/ui/copy-ok/reveal.ts": faithful,
    "registry/ui/copy-ok/component.tsx": wrapper,
    "registry/ui/copy-timing/meta.json": meta("copy-timing"),
    "registry/ui/copy-timing/reveal.ts": faithful.replace("duration: 850", "duration: 800"),
    "registry/ui/copy-timing/component.tsx": wrapper,
    "registry/ui/copy-rewrite/meta.json": meta("copy-rewrite"),
    "registry/ui/copy-rewrite/reveal.ts": [
      "export const reveal = (el: HTMLElement) =>",
      "  el.animate({ opacity: [0, 1] }, { duration: 850 });",
      "export const extra = true;",
    ].join("\n"),
    "registry/ui/copy-rewrite/component.tsx": wrapper,
    "registry/ui/thin-copy/meta.json": meta("thin-copy"),
    "registry/ui/thin-copy/reveal.ts": faithful,
    "registry/ui/thin-copy/component.tsx": Array.from({ length: 20 }, (_, i) => `export const v${i} = ${i};`).join("\n"),
  });
  try {
    const issues: ImportLintIssue[] = [];
    checkSourceParity(fx.root, issues, { sourceBase: path.join(fx.root, "src-projects"), legacy: ["legacy-atom"] });
    const got = issues.map((i) => `${i.file.split("/")[2]}:${i.line}:${/Angka/.test(i.message) ? "number" : /baris sama/.test(i.message) ? "ratio" : /kode komponen/.test(i.message) ? "share" : "missing"}`).sort();
    assert.deepEqual(
      got,
      ["copy-rewrite:1:ratio", "copy-timing:1:ratio", "copy-timing:5:number", "new-rewrite:1:missing", "thin-copy:1:share"],
      `Unexpected source-parity issues: ${JSON.stringify(issues)}`,
    );
  } finally {
    fx.cleanup();
  }
}
}
