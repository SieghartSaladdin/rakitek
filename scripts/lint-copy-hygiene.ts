import fs from "node:fs";
import path from "node:path";
import type { ImportLintIssue } from "./lint-imports";

// Copy-first extraction keeps source code, so two source habits must still be replaced:
// - rakitek/no-source-font-name: a commercial font listed in a style's `originalFonts` never appears
//   in component code. The public build does not ship it, so the text would fall back to a generic
//   family instead of the style's substitute. Use var(--rk-font-*).
// - rakitek/style-agnostic-css: component CSS is never locked to one style with
//   [data-rk-style=...] selectors; scope it to the component root so it works under every style.

const FOLDERS = ["ui", "sections", "templates", "pages"];

/** Drop identifiers used as code (calls, property access, declarations) so only text and strings remain. */
export function stripCodeNames(line: string): string {
  return line
    .replace(/\b(const|let|var|function|class)\s+[\w$]+/g, " ")
    .replace(/\.\s*[\w$]+/g, " ")
    .replace(/\b[\w$]+(?=\s*\()/g, " ")
    .replace(/^\s*[\w$]+\s*,\s*$/, " ")
    .replace(/\b[\w$]+(?=\s*:(?!:))/g, " ");
}


function walk(dir: string, out: string[] = []): string[] {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(css|tsx?)$/.test(entry.name)) out.push(full);
  }
  return out;
}

function commercialFonts(root: string): string[] {
  const stylesDir = path.join(root, "registry", "styles");
  if (!fs.existsSync(stylesDir)) return [];
  const names = new Set<string>();
  for (const id of fs.readdirSync(stylesDir)) {
    const metaPath = path.join(stylesDir, id, "meta.json");
    if (!fs.existsSync(metaPath)) continue;
    const meta = JSON.parse(fs.readFileSync(metaPath, "utf8")) as { originalFonts?: { family: string; license: string }[] };
    for (const font of meta.originalFonts ?? []) if (font.license === "commercial") names.add(font.family);
  }
  return [...names];
}

export function checkCopyHygiene(root: string, issues: ImportLintIssue[]) {
  const fonts = commercialFonts(root);
  const fontRe = fonts.length ? new RegExp(fonts.map((f) => f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "i") : null;
  for (const folder of FOLDERS) {
    for (const file of walk(path.join(root, "registry", folder))) {
      const rel = path.relative(root, file).replaceAll("\\", "/");
      fs.readFileSync(file, "utf8").split(/\r?\n/).forEach((line, i) => {
        const hit = fontRe && line.match(fontRe);
        if (hit) {
          issues.push({
            rule: "rakitek/no-source-font-name",
            file: rel,
            line: i + 1,
            message: `Font berbayar "${hit[0]}" ditulis langsung; build publik tidak memuatnya. Pakai var(--rk-font-*) (font asli dimuat lewat ?rkFonts=original).`,
          });
        }
        if (file.endsWith(".css") && line.includes("[data-rk-style=")) {
          issues.push({
            rule: "rakitek/style-agnostic-css",
            file: rel,
            line: i + 1,
            message: "CSS komponen dikunci ke satu style lewat [data-rk-style=...]. Scope ke elemen root komponen supaya tetap jalan di style lain.",
          });
        }
      });
    }
  }
}
