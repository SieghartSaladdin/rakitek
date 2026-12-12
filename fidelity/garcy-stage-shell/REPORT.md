# Fidelity Report: garcy-stage-shell

- **Kind / Level:** `template` / `template`
- **Composes:** none
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`)
- **Live Extract Preview:** `http://localhost:3085/preview/template/garcy-stage-shell?rkFonts=original`

A template has no single original page to compare against; this file proves the shell geometry. The assembly proof
is in `fidelity/garcy-studio-demo-page/` (step 1: 0 FAIL, 0 WARN against the source's `/studio/`).

## Copy-first

- `spotlight.ts` <- `src/engine/entry/atmosphere.ts` (`setupSpotlight`)
- `dom.ts` <- `src/engine/dom.ts`
- `stage.css` <- `src/styles/tokens.css` + `opening.css` + `projects-final.css` + `case.css` (stage, spotlight and its projects-phase variants)

## Shell geometry

| Viewport | `.stage` | `.spotlight` | scene slot |
| --- | --- | --- | --- |
| 1920x980 | 4,4 1912x972, radius 20px | 4,4 1912x972 | 4,4 1912x972 |
| 1024x768 | 4,4 1016x760, radius 20px | 4,4 1016x760 | 4,4 1016x760 |

`.stage` at 1920 equals the source `.stage` (fixed, inset 4px, radius 20px). Data: `extract-1920.json`, `extract-1024.json`.

| Desktop 1920x980 | Laptop 1024x768 |
| --- | --- |
| ![shell 1920](extract-1920.jpg) | ![shell 1024](extract-1024.jpg) |
