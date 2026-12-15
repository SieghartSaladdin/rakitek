# Fidelity Report: garcy-studio-demo-page

- **Kind / Level:** `page` / `page`
- **Composes:** `sections/garcy-intro-loader`, `sections/garcy-tornado-gallery`, `sections/garcy-case-blocks`, `sections/garcy-approach-story`, `sections/garcy-project-dome`, `sections/garcy-studio-finale`, `sections/garcy-notification-stack`, `sections/garcy-site-chrome`
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`, the source app in dev mode)
- **Live Extract Preview:** `http://localhost:3085/preview/page/garcy-studio-demo-page?rkFonts=original` (licensed source fonts from `apps/web/public/local-fonts/garcy-glass-noir/`)
- **Original state measured:** `/studio/` vs `#studio` (full stage: chrome + studio finale), neutral data.

## Copy-first

Markup (the source React components), engine and CSS are copied from the source (`rakitek/source-parity`). The `data-rk-garcy` scope attribute sits on the copied root element itself, so the DOM has no extra wrapper:

- `Experience.tsx` <- `src/components/experience/Experience.tsx`
- `CaseStudies.tsx` <- `src/components/experience/CaseStudies.tsx`
- `CasePage.tsx` <- `src/components/case/CasePage.tsx`
- `routes.ts` <- `src/engine/routes.ts`
- `app.ts` <- `src/engine/app.ts`
- `scene-input.ts` <- `src/engine/scene-input.ts`
- `notification-sound.ts` <- `src/engine/notification-sound.ts`
- `opening.ts` <- `src/engine/opening.ts`
- `dom.ts` <- `src/engine/dom.ts`
- `button-effects.ts` <- `src/engine/effects/button-effects.ts`
- `card-effects.ts` <- `src/engine/effects/card-effects.ts`
- `pixel-text.ts` <- `src/engine/effects/pixel-text.ts`
- `atmosphere.ts` <- `src/engine/entry/atmosphere.ts`
- `dither.ts` <- `src/engine/entry/dither.ts`
- `entry-background.ts` <- `src/engine/entry/entry-background.ts`
- `logo-animation.ts` <- `src/engine/entry/logo-animation.ts`
- `studio-menu.ts` <- `src/engine/menu/studio-menu.ts`
- `menu-search.ts` <- `src/engine/menu/menu-search.ts`
- `menu-effects.ts` <- `src/engine/menu/menu-effects.ts`
- `floppy.ts` <- `src/engine/menu/floppy.ts`
- `contact.ts` <- `src/engine/menu/contact.ts`
- `dome.ts` <- `src/engine/scenes/dome.ts`
- `dome-math.ts` <- `src/engine/scenes/dome-math.ts`
- `final.ts` <- `src/engine/scenes/final.ts`
- `moment.ts` <- `src/engine/scenes/moment.ts`
- `music.ts` <- `src/engine/scenes/music.ts`
- `project-pages.ts` <- `src/engine/scenes/project-pages.ts`
- `scene-effects.ts` <- `src/engine/scenes/scene-effects.ts`
- `story.ts` <- `src/engine/scenes/story.ts`
- `story-carousel.ts` <- `src/engine/scenes/story-carousel.ts`
- `types.ts` <- `src/data/types.ts`
- `menu.css` <- `src/styles/tokens.css` + `src/styles/opening.css` + `src/styles/moment-story.css` + `src/styles/projects-final.css` + `src/styles/case.css` + `src/styles/menu.css` + `src/styles/contact-floppy.css`
- `testimonial-videos.ts` <- `src/engine/testimonial-videos.ts`
- `contact-steps.ts` <- `src/engine/menu/contact-steps.ts`
- `menu-markup.ts` <- `src/engine/menu/menu-markup.ts`
- `stage.css` <- `src/styles/tokens.css` + `src/styles/opening.css` + `src/styles/projects-final.css` + `src/styles/case.css`

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 13 | **0** | 6 |
| 1024x768 | 13 | **0** | 6 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- text: neutral sample copy instead of the source's brand copy.

## Verifikasi 2 langkah

1. **Data asli (assembly check):** the page rendered with the source's own data module and media (temporary, not committed: the source `src/data` and a local symlink to its `public/assets`, so the copied engine runs on the same files).
   - `/studio/` vs `#studio`: 14 elements, **0 FAIL, 0 WARN** at 1920 and 1024 (`step1-original-*` vs `step1-extract-*`).
   - Case hero `/projects/aomu/` vs `#case/aomu`: 12 elements, **0 FAIL, 0 WARN** at 1920 and 1024 (`step1-case-hero-*`).
   - Case body (every block revealed, first row scrolled to the top): 11 elements, **0 FAIL, 0 WARN** at 1920 and 1024 (`step1-case-body-*`).
2. **Data netral:** `studio.ts` + `demo-*.ts` (varsa.studio, Unsplash photos, nine neutral case studies). `original-*`/`extract-*` here are the neutral `#studio` run: 0 FAIL at 1920 and 1024 (WARN: neutral copy and photos). Every scene (`#messages`, `#moments`, `#work`, `#approach` at its end, `#studio`, `#case/harbor` scrolled to its end) was checked at 1920, 1024 and 375: `scrollWidth - innerWidth = 0`, the case region has no horizontal overflow, and no visible text box is clipped. The fixed Back pill covers content while the case scrolls, as in the source.

## DOM structure

The page renders the source's `Experience.tsx` (copied), and each scene renders its section's copy of the source scene component with `data-rk-garcy` on the copied root, so there is no wrapper element. Element tree under `main.stage` (tag and classes, three levels, repeated lists collapsed): `dom-source.txt` (source `/`) vs `dom-extract.txt` (this page). They are identical except for content: the source's Awwwards ribbon (`a.awwwards-ribbon`, a brand part not copied), four more `article.case-page` (the source has 13 case studies, the neutral data 9), and the reel's `<source>` (the neutral data has no reel video).

## Fonts

The public substitutes were chosen by measurement: [FONTS.md](FONTS.md) (score tables and `fonts-compare.jpg`).

## Scene orchestration

The page runs the source orchestrator itself: `app.ts`, `scene-input.ts`, `routes.ts` (the source file; site paths became hashes) and every scene module are copied into this folder, the stage is the copied `Experience.tsx`, and the sections only supply their copied scene markup and CSS (`stage={false}`, `engine={false}`). Deep links: `#messages`, `#moments`, `#work`, `#approach`, `#clients`, `#testimonials`, `#studio`, `#case/<slug>`; `?open=search` / `?open=contact` open a window on the studio scene. A dome tile or a "Project" search result opens `#case/<slug>` (new history entry); Back, "Back to projects" and Escape return to the dome.

## Motion

Timed frame sheets (original left, extract right) and the audit are in [MOTION.md](MOTION.md) and `motion/*.jpg`.
