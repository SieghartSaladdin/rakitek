import assert from "node:assert/strict";
import type { ImportLintIssue } from "./lint-imports";
import { checkCopyHygiene, stripCodeNames } from "./lint-copy-hygiene";
import { normaliseLine } from "./lint-source-parity";

type MakeFixture = (files: Record<string, string>) => { root: string; cleanup: () => void };

/** Case 10: copy hygiene. Commercial font names and style-locked CSS fail; font tokens count as an allowed edit. */
export function testCopyHygiene(makeFixture: MakeFixture) {
  const same = (a: string, b: string) => assert.equal(normaliseLine(a), normaliseLine(b), `${a} vs ${b}`);
  same(".a{font:500 14px/18px 'Restart Soft',sans-serif}", ".a{font:500 14px/18px var(--rk-font-body)}");
  same(".b{font:10px 'ABC Diatype Mono',monospace;color:#fff}", ".b{font:10px var(--rk-font-mono),monospace;color:var(--rk-fg)}");
  same(":root{--mono:'ABC Diatype Mono',monospace}", ":root{--mono:var(--rk-font-mono)}");
  same(
    ".a,.b{font:500 11px/1 'Restart Soft';color:#fff}.c[data-step=\"5\"]{font:400 10px 'Restart Soft'}",
    ".a,.b{font:500 11px/1 var(--rk-font-body);color:var(--rk-fg)}.c[data-step=\"5\"]{font:400 10px var(--rk-font-body)}",
  );
  assert.notEqual(normaliseLine(".a{font:500 14px 'X',sans-serif}"), normaliseLine(".a{font:500 15px var(--rk-font-body)}"));

  const BUZZ = /\bunlock\b/i;
  assert.ok(!BUZZ.test(stripCodeNames("if (withSound) await sound.unlock();")), "method call is code");
  assert.ok(!BUZZ.test(stripCodeNames("async function unlock() {")), "declaration is code");
  assert.ok(!BUZZ.test(stripCodeNames("const unlock = () => ctx.resume();")), "binding is code");
  assert.ok(!BUZZ.test(stripCodeNames("  unlock,")), "shorthand property is code");
  assert.ok(!BUZZ.test(stripCodeNames("  unlock: () => ctx.resume(),")), "object key is code");
  assert.ok(BUZZ.test(stripCodeNames('<p>Unlock your brand</p>')), "JSX text is still checked");
  assert.ok(BUZZ.test(stripCodeNames('label: "Unlock the studio",')), "string copy is still checked");

  const fx = makeFixture({
    "registry/styles/demo-style/meta.json": JSON.stringify({
      id: "demo-style",
      originalFonts: [
        { family: "Restart Soft", role: "body", license: "commercial", substitute: "Figtree" },
        { family: "Inter", role: "mono", license: "open", substitute: "Inter" },
      ],
    }),
    "registry/sections/bad-copy/menu.css": [
      '@scope ([data-rk-style="demo-style"]) {',
      ".row{font:400 16px 'Restart Soft',sans-serif}",
      "}",
    ].join("\n"),
    "registry/sections/bad-copy/engine.ts": 'ctx.font = "12px Restart Soft";\n',
    "registry/sections/good-copy/menu.css": "@scope ([data-garcy-root]) {\n.row{font:400 16px var(--rk-font-body);font-family:Inter}\n}\n",
  });
  try {
    const issues: ImportLintIssue[] = [];
    checkCopyHygiene(fx.root, issues);
    const got = issues.map((i) => `${i.rule}@${i.file.split("/").slice(2).join("/")}:${i.line}`).sort();
    assert.deepEqual(
      got,
      [
        "rakitek/no-source-font-name@bad-copy/engine.ts:1",
        "rakitek/no-source-font-name@bad-copy/menu.css:2",
        "rakitek/style-agnostic-css@bad-copy/menu.css:1",
      ],
      `Unexpected copy-hygiene issues: ${JSON.stringify(issues)}`,
    );
  } finally {
    fx.cleanup();
  }
}
