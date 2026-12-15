import fs from "node:fs";
import path from "node:path";
import type { ImportLintIssue } from "./lint-imports";
import { isJsxTextLine, normaliseJsx, stripRakitekAttrs } from "./lint-source-markup";


// rakitek/source-parity: extraction copies the REA source, it does not rewrite it.
// Every component lists `copiedFrom` in meta.json ({ file, source }); each copied file is
// compared line by line with its source after normalising the changes the skill allows
// (colour literals <-> tokens, asset/import paths, font names, scoping document -> root,
// whitespace, quotes, comments). Anything else counts as rewritten. Numbers (durations,
// easing, sizes) may never be introduced or changed, only kept or dropped with their line.

const RULE = "rakitek/source-parity";
const FOLDERS = ["ui", "sections", "templates", "pages"];
/** Share of normalised lines in each copied file that must come from the source. */
export const MIN_COPY_RATIO = 0.85;
/** Share of a component folder's code lines (excluding preview/demo data) that must be declared copies. */
export const MIN_FOLDER_SHARE = 0.5;
const FREE_NUMBERS = new Set(["0", "1", "100", "100%"]);

interface CopyRef {
  file: string;
  source: string | string[];
}

interface ParityOptions {
  /** Folder that holds the REA source projects (default: the parent of the rakitek root). */
  sourceBase?: string;
  legacy?: string[];
  notices?: string[];
}

function isComment(line: string) {
  return /^(\/\/|\/\*|\*|\*\/|\{\/\*)/.test(line);
}

/** Normalise one line so only the changes the skill does not allow remain visible. */
export function normaliseLine(raw: string): string {
  let s = raw.trim();
  s = s.replace(/'/g, '"');
  s = s.replace(/\b(from|import|require)\s*\(?\s*"[^"]*"/g, "$1 IMP");
  // One quoted string at a time, so a path check never spans two strings on a minified line.
  s = s.replace(/"[^"]*"/g, (str) => (/\/|\.(jpe?g|png|webp|avif|gif|svg|mp4|webm|mp3|json|woff2?|ttf|otf)\b/i.test(str) ? "URL" : str));
  s = s.replace(/url\([^)]*\)/gi, "URL");
  s = s.replace(/`[^`]*(\/|\.(jpe?g|png|webp|avif|gif|svg|mp4|webm|mp3|json|woff2?))[^`]*`/gi, "URL");
  // Media assigned in code (video.poster = `/assets/...` -> video.poster = media.poster) is an asset edit.
  s = s.replace(/(\.(?:src|srcset|poster|href))\s*=\s*[^;=][^;]*/g, "$1=URL");
  s = s.replace(/font-family\s*:[^;]*/gi, "font-family:F");
  // Font families (source names or --rk-font-* tokens) inside `font:` shorthands and custom properties.
  const family = String.raw`(?:"[^"]*"|var\(--rk-font-[a-z]+\))(?:\s*,\s*(?:"[^"]*"|[\w-]+))*`;
  s = s.replace(new RegExp(String.raw`(\bfont:[^;{}"]*?)` + family, "g"), "$1F");
  s = s.replace(new RegExp(String.raw`(--[\w-]+:\s*)` + family, "g"), "$1F");
  s = s.replace(/[\w$.]+\.(querySelector(?:All)?|getElementById|addEventListener|removeEventListener)\(/g, "X.$1(");
  for (let i = 0; i < 4; i += 1) {
    s = s.replace(/var\(--[\w-]+(,[^()]*)?\)/g, "T");
    s = s.replace(/\b(rgba?|hsla?|color-mix)\([^()]*\)/gi, "T");
  }
  s = s.replace(/#[0-9a-fA-F]{3,8}\b/g, "T").replace(/\b(white|black|transparent|currentColor)\b/g, "T");
  return s.replace(/\s+/g, "").replace(/[;,]+$/, "");
}

function codeLines(text: string, jsx = false): { norm: string; line: number }[] {
  const out: { norm: string; line: number }[] = [];
  text.split(/\r?\n/).forEach((raw, i) => {
    const t = raw.trim();
    if (!t || isComment(t)) return;
    // Imports are an allowed edit (paths, renamed data bindings): any import matches any import.
    if (/^import\b.*\bfrom\b|^import\s+["']/.test(t)) {
      out.push({ norm: "IMPORT", line: i + 1 });
      return;
    }
    const norm = jsx && isJsxTextLine(t) ? "TEXT" : jsx ? normaliseJsx(normaliseLine(stripRakitekAttrs(t))) : normaliseLine(t);
    if (norm) out.push({ norm, line: i + 1 });
  });
  return out;
}

function numbers(line: string): string[] {
  return [...line.matchAll(/(?<![A-Za-z_$#\d.])(\d*\.\d+|\d+)([a-z%]*)/g)].map((m) => m[0]);
}

/** LCS alignment of copy lines against source lines: returns matched copy->source index pairs. */
function align(copy: string[], source: string[]): Array<[number, number]> {
  const n = copy.length;
  const m = source.length;
  const dp = new Int32Array((n + 1) * (m + 1));
  for (let i = n - 1; i >= 0; i -= 1) {
    for (let j = m - 1; j >= 0; j -= 1) {
      dp[i * (m + 1) + j] =
        copy[i] === source[j] ? dp[(i + 1) * (m + 1) + j + 1] + 1 : Math.max(dp[(i + 1) * (m + 1) + j], dp[i * (m + 1) + j + 1]);
    }
  }
  const pairs: Array<[number, number]> = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (copy[i] === source[j]) {
      pairs.push([i, j]);
      i += 1;
      j += 1;
    } else if (dp[(i + 1) * (m + 1) + j] >= dp[i * (m + 1) + j + 1]) i += 1;
    else j += 1;
  }
  return pairs;
}

export interface ParityResult {
  ratio: number;
  /** Copy line numbers (1-based) whose numbers do not come from the replaced source lines. */
  numberDrift: Array<{ line: number; values: string[] }>;
}

/** `jsx`: the copy is a .tsx/.jsx file, so JSX text and media moved to props count as allowed edits. */
export function compareCopy(copyText: string, sourceText: string, jsx = false): ParityResult {
  const copy = codeLines(copyText, jsx);
  const source = codeLines(sourceText, jsx);
  const pairs = align(copy.map((l) => l.norm), source.map((l) => l.norm));
  const drift: ParityResult["numberDrift"] = [];
  const anchors: Array<[number, number]> = [[-1, -1], ...pairs, [copy.length, source.length]];
  for (let k = 0; k < anchors.length - 1; k += 1) {
    const [ci, si] = anchors[k];
    const [cj, sj] = anchors[k + 1];
    if (cj - ci <= 1) continue;
    const pool = new Map<string, number>();
    for (let s = si + 1; s < sj; s += 1) for (const v of numbers(source[s].norm)) pool.set(v, (pool.get(v) ?? 0) + 1);
    for (let c = ci + 1; c < cj; c += 1) {
      const extra = numbers(copy[c].norm).filter((v) => {
        if (FREE_NUMBERS.has(v)) return false;
        const left = pool.get(v) ?? 0;
        if (left > 0) {
          pool.set(v, left - 1);
          return false;
        }
        return true;
      });
      if (extra.length) drift.push({ line: copy[c].line, values: extra });
    }
  }
  // Extra imports in the copy (local helpers, data props) do not count against it.
  const matched = new Set(pairs.map(([c]) => c));
  const counted = copy.filter((l, i) => matched.has(i) || l.norm !== "IMPORT").length;
  return { ratio: counted ? pairs.length / counted : 1, numberDrift: drift };
}

function nonBlankLines(file: string) {
  return fs.readFileSync(file, "utf8").split(/\r?\n/).filter((l) => l.trim()).length;
}

function resolveSourceRoot(base: string, sourceRef: string): string | null {
  for (const candidate of [sourceRef, `${sourceRef}(done)`]) {
    const full = path.join(base, candidate);
    if (fs.existsSync(full)) return full;
  }
  return null;
}

function readMeta(file: string): { id?: string; sourceRef?: string; copiedFrom?: CopyRef[] } {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return {};
  }
}

/** Registry-relative paths of every file declared as a source copy (exempt from size/comment style rules). */
export function copiedFiles(root: string): Set<string> {
  const out = new Set<string>();
  for (const folder of FOLDERS) {
    const base = path.join(root, "registry", folder);
    if (!fs.existsSync(base)) continue;
    for (const id of fs.readdirSync(base)) {
      const meta = readMeta(path.join(base, id, "meta.json"));
      for (const ref of meta.copiedFrom ?? []) out.add(`registry/${folder}/${id}/${ref.file}`);
    }
  }
  return out;
}

export function checkSourceParity(root: string, issues: ImportLintIssue[], options: ParityOptions = {}) {
  const sourceBase = options.sourceBase ?? path.resolve(root, "..");
  const legacy = new Set<string>(options.legacy ?? JSON.parse(fs.readFileSync(path.join(root, "scripts", "source-parity-legacy.json"), "utf8")));
  for (const folder of FOLDERS) {
    const base = path.join(root, "registry", folder);
    if (!fs.existsSync(base)) continue;
    for (const id of fs.readdirSync(base)) {
      const dir = path.join(base, id);
      const metaPath = path.join(dir, "meta.json");
      if (!fs.existsSync(metaPath)) continue;
      const metaRel = `registry/${folder}/${id}/meta.json`;
      const meta = readMeta(metaPath);
      const refs = meta.copiedFrom ?? [];
      const push = (file: string, line: number, message: string) => issues.push({ rule: RULE, file, line, message });
      if (!refs.length) {
        if (!legacy.has(id)) {
          push(metaRel, 1, "Komponen baru wajib menyalin kode source REA: isi `copiedFrom` ([{ file, source }]) di meta.json. Jangan menulis ulang dari nol (skill rakitek-extract bagian 2).");
        }
        continue;
      }
      if (legacy.has(id)) {
        push(metaRel, 1, `Komponen sudah punya copiedFrom; hapus "${id}" dari scripts/source-parity-legacy.json.`);
      }
      const sourceRoot = meta.sourceRef ? resolveSourceRoot(sourceBase, meta.sourceRef) : null;
      if (!sourceRoot) {
        options.notices?.push(`[source-parity] source "${meta.sourceRef}" tidak ada di mesin ini; ${id} dilewati.`);
        continue;
      }
      let copiedLines = 0;
      for (const ref of refs) {
        const copyPath = path.join(dir, ref.file);
        const copyRel = `registry/${folder}/${id}/${ref.file}`;
        const sources = Array.isArray(ref.source) ? ref.source : [ref.source];
        const missing = sources.filter((s) => !fs.existsSync(path.join(sourceRoot, s)));
        if (!fs.existsSync(copyPath) || missing.length) {
          push(metaRel, 1, `copiedFrom tidak valid: ${!fs.existsSync(copyPath) ? `file ${ref.file} tidak ada` : `source ${missing.join(", ")} tidak ada di ${meta.sourceRef}`}.`);
          continue;
        }
        copiedLines += nonBlankLines(copyPath);
        const sourceText = sources.map((s) => fs.readFileSync(path.join(sourceRoot, s), "utf8")).join("\n");
        const result = compareCopy(fs.readFileSync(copyPath, "utf8"), sourceText, /\.[jt]sx$/.test(ref.file));
        if (result.ratio < MIN_COPY_RATIO) {
          push(copyRel, 1, `Hanya ${(result.ratio * 100).toFixed(0)}% baris sama dengan ${sources.join(" + ")} (minimal ${MIN_COPY_RATIO * 100}%). Salin kodenya; yang boleh diubah hanya aset, teks brand, warna->token, font, dan scoping ke root.`);
        }
        for (const d of result.numberDrift.slice(0, 5)) {
          push(copyRel, d.line, `Angka ${d.values.join(", ")} tidak ada di baris source yang digantikan (${sources.join(" + ")}). Durasi, easing, dan ukuran harus sama persis dengan source.`);
        }
      }
      const codeFiles = (fs.readdirSync(dir, { recursive: true }) as string[]).filter((f) => {
        const name = path.basename(f);
        return /\.(tsx?|css)$/.test(name) && name !== "preview.tsx" && !name.startsWith("demo-");
      });
      const total = codeFiles.reduce((sum, f) => sum + nonBlankLines(path.join(dir, f)), 0);
      if (total && copiedLines / total < MIN_FOLDER_SHARE) {
        push(metaRel, 1, `Baru ${((copiedLines / total) * 100).toFixed(0)}% kode komponen berasal dari salinan source (minimal ${MIN_FOLDER_SHARE * 100}%). Pindahkan logika ke file salinan; component.tsx cukup pembungkus tipis.`);
      }
    }
  }
}
