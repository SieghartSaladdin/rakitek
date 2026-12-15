import fs from "node:fs";
import path from "node:path";
import type { ImportLintIssue } from "./lint-imports";

// Markup is source code too. Copy-first components copy the source's React components
// (src/components/...) and markup builders, not only engines and CSS:
// - normaliseJsx: in .tsx copies, brand text and media moved to props (`Back` -> `{backLabel}`,
//   alt/aria-label/title/placeholder, src/href, data constants -> props) counts as an allowed edit.
// - rakitek/thin-wrapper: an own (non-copied) component.tsx keeps at most MAX_WRAPPER_LINES lines of
//   its own code (imports, type/interface blocks and the destructured props signature excluded).
// - rakitek/copy-same-name: a file whose name also exists in the source project must be a declared copy.

export const MAX_WRAPPER_LINES = 40;
const WRAPPER_EXEMPT = new Set(["component.tsx", "preview.tsx", "meta.json", "index.ts"]);
const FOLDERS = ["ui", "sections", "templates", "pages"];
const KEYWORD = /^(return|const|let|var|import|export|if|else|case|default|break|type|interface|await|throw)\b/;

/** True for a .tsx line that is only JSX text or only a `{prop}` expression. */
export function isJsxTextLine(raw: string): boolean {
  const t = raw.trim();
  if (/^\{[\w$.?[\]"']+\}$/.test(t)) return true;
  return /[A-Za-z]/.test(t) && /^[^<>{}=;()[\]:"'`]+$/.test(t) && !t.endsWith(",") && !KEYWORD.test(t);
}

/** Raw .tsx line minus rakitek-owned additions on a copied element: ref, event handlers, data-rk-* attributes. */
export function stripRakitekAttrs(raw: string): string {
  return raw.replace(/\s(ref|on[A-Z]\w*)=\{[^{}]*\}/g, "").replace(/\sdata-rk-[\w-]+(=("[^"]*"|'[^']*'|\{[^{}]*\}))?/g, "");
}

/** Extra normalisation for an already normalised .tsx line. */
export function normaliseJsx(norm: string): string {
  // Attribute values: "literal", {`template ${x}`}, {expr}, or a path already folded to URL.
  const value = String.raw`("[^"]*"|\{` + "`[^`]*`" + String.raw`\}|\{[^{}]*\}|URL)`;
  let s = norm.replace(new RegExp(String.raw`(aria-label|aria-description|alt|title|placeholder|label|content)=` + value, "g"), "$1=TEXT");
  s = s.replace(new RegExp(String.raw`(href|src|poster)=` + value, "g"), "$1=URL");
  for (let i = 0; i < 3; i += 1) s = s.replace(/>([^<>{}]+|\{[^{}]*\})</g, ">TEXT<");
  s = s.toLowerCase();
  return s.replace(/^export(default)?function[\w$]+\(.*\)\{$/, "FN");
}

function resolveSourceRoot(base: string, sourceRef: string): string | null {
  for (const candidate of [sourceRef, `${sourceRef}(done)`]) {
    const full = path.join(base, candidate);
    if (fs.existsSync(full)) return full;
  }
  return null;
}

function sourceNames(dir: string, out = new Set<string>()): Set<string> {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) sourceNames(path.join(dir, entry.name), out);
    else out.add(entry.name);
  }
  return out;
}

/** Lines of the wrapper's own code: no imports, comments, type/interface blocks or destructured props signature. */
export function ownWrapperLines(text: string): number {
  let count = 0;
  let depth = 0;
  let skipping: "block" | "signature" | null = null;
  for (const raw of text.split(/\r?\n/)) {
    const t = raw.trim();
    if (skipping === "signature") {
      if (/^\}\s*:\s*[\w<>[\]., ]+\)\s*\{$/.test(t)) skipping = null;
      continue;
    }
    if (skipping === "block") {
      depth += (t.match(/[{(]/g) ?? []).length - (t.match(/[})]/g) ?? []).length;
      if (depth <= 0) skipping = null;
      continue;
    }
    if (!t || /^(\/\/|\/\*|\*|\*\/)/.test(t) || /^import\b/.test(t) || /^["']use client["'];?$/.test(t)) continue;
    if (/^(export\s+)?(interface|type)\s/.test(t)) {
      depth = (t.match(/[{(]/g) ?? []).length - (t.match(/[})]/g) ?? []).length;
      if (depth > 0) skipping = "block";
      continue;
    }
    if (/^export\s+(default\s+)?function\s+\w+\(\{$/.test(t)) {
      skipping = "signature";
      continue;
    }
    count += 1;
  }
  return count;
}

export function checkSourceMarkup(root: string, issues: ImportLintIssue[], options: { sourceBase?: string; legacy?: string[] } = {}) {
  const sourceBase = options.sourceBase ?? path.resolve(root, "..");
  const legacy = new Set<string>(options.legacy ?? JSON.parse(fs.readFileSync(path.join(root, "scripts", "source-parity-legacy.json"), "utf8")));
  for (const folder of FOLDERS) {
    const base = path.join(root, "registry", folder);
    if (!fs.existsSync(base)) continue;
    for (const id of fs.readdirSync(base)) {
      const dir = path.join(base, id);
      const metaPath = path.join(dir, "meta.json");
      if (legacy.has(id) || !fs.existsSync(metaPath)) continue;
      const meta = JSON.parse(fs.readFileSync(metaPath, "utf8")) as { sourceRef?: string; copiedFrom?: { file: string }[] };
      const declared = new Set((meta.copiedFrom ?? []).map((r) => r.file.replaceAll("\\", "/")));
      const rel = (f: string) => `registry/${folder}/${id}/${f}`;
      const wrapper = path.join(dir, "component.tsx");
      if (fs.existsSync(wrapper) && !declared.has("component.tsx")) {
        const own = ownWrapperLines(fs.readFileSync(wrapper, "utf8"));
        if (own > MAX_WRAPPER_LINES) {
          issues.push({
            rule: "rakitek/thin-wrapper",
            file: rel("component.tsx"),
            line: 1,
            message: `component.tsx punya ${own} baris kode sendiri (maks ${MAX_WRAPPER_LINES}). Salin komponen React source-nya (src/components/...) ke file salinan, ganti teks/media jadi props, lalu render dari sini.`,
          });
        }
      }
      const sourceRoot = meta.sourceRef ? resolveSourceRoot(sourceBase, meta.sourceRef) : null;
      if (!sourceRoot) continue;
      const names = sourceNames(path.join(sourceRoot, "src"));
      for (const f of fs.readdirSync(dir, { recursive: true }) as string[]) {
        const file = f.replaceAll("\\", "/");
        const name = path.basename(file);
        if (WRAPPER_EXEMPT.has(name) || declared.has(file) || !names.has(name)) continue;
        issues.push({
          rule: "rakitek/copy-same-name",
          file: rel(file),
          line: 1,
          message: `File ${name} juga ada di source ${meta.sourceRef}, tapi tidak tercatat di copiedFrom. Salin file source-nya (ubah hanya data/teks jadi parameter), jangan tulis ulang.`,
        });
      }
    }
  }
}
