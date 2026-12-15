# Motion parity: garcy-studio-demo-page

Static fidelity (`REPORT.md`) cannot see motion. Since the copy-first re-extraction (`extract/garcy-copy-first`)
the page no longer re-implements the source's motion: it runs the source's own modules, copied line for line
(`rakitek/source-parity` checks each copy against the source):

`app.ts` (phase orchestrator), `scene-input.ts`, `notification-sound.ts`, `opening.ts`, `moment.ts`, `dome.ts`,
`dome-math.ts`, `story.ts`, `story-carousel.ts`, `scene-effects.ts`, `final.ts`, `project-pages.ts`, `music.ts`,
`atmosphere.ts`, `dither.ts`, `entry-background.ts`, `logo-animation.ts`, `studio-menu.ts`, `menu-search.ts`,
`menu-effects.ts`, `floppy.ts`, `contact.ts`, `button-effects.ts`, `card-effects.ts`, `pixel-text.ts`, `dom.ts`,
and the source CSS (keyframes, transitions, delays) through the sections' copied stylesheets.

Only these edits were made (all allowed by the copy-first rule): asset paths and brand text come from props
(`content.ts`), colours are `--rk-*` tokens with the source values (garcy-only colours as `--rk-garcy-<hex>` tokens),
font families are `--rk-font-*` tokens (in CSS and in the engine's `document.fonts.load` calls),
`document`/`window` lookups and listeners are scoped to the component root (`scope.ts`), the site paths in
`routes.ts` became hash routes, and analytics calls were removed. Durations, easings, delays, order, sizes and
algorithms are unchanged. The markup is copied too: the page renders the source's `Experience.tsx`, `CaseStudies.tsx`
and `CasePage.tsx`, and every scene renders its section's copy of the source scene component (`EntryScene.tsx`,
`OpeningScene.tsx`, `MomentScene.tsx`, `ProjectsDome.tsx`, `StoryScene.tsx`, `FinalScene.tsx`, `SiteHeader.tsx`,
`AudioControls.tsx`, `VideoDialog.tsx`), so the engine animates the same element tree as the source.

## How the sheets were taken

Original: the source app (`next dev`, port 3081). Extract: the demo page (`next dev`, port 3085) with
`?rkFonts=original` and the source's own data and media (step-1 data, not committed), so text and images are the
same and any difference would come from code. Both at 1920x980 in the shared headless browser, animations on,
identical CDP input; the clock starts at the same engine event on both sides (named per scenario), so the
source's own boot time does not shift the rows. Each row is labelled with the planned offset and the measured one.

| Scenario | Clock starts at | Sheet | Result |
| --- | --- | --- | --- |
| Loader load: Lottie wordmark, then buttons and intro copy together | the still becomes visible after the dither reveal | `motion/loader-load.jpg` | same: dot drop at 300 ms, wordmark burst 1200-1800 ms, buttons and copy appear together at 3300 ms on both sides |
| Moment rise: tornado rises and assembles, headline pixel reveal, italic "for" | `.next-scene` gets `moment-active` | `motion/moment-rise.jpg` | same: headline pixels from about 1600 ms, words at 2400 ms, "for" flips in at about 5200 ms on both sides; card placement differs because the source shuffles the cards on every run |
| Approach copy reveal | `.story` gets `story-active` | `motion/approach-copy.jpg` | same |
| Approach title: pixel reveal, gap, "don't" unfold | runway scrolled to 1.95 viewports | `motion/approach-title.jpg` | same |
| Studio finale: copy, title, mark, team cards | `.final-scene` gets `final-active` | `motion/studio-final.jpg` | same timeline; team cards can land about 100 ms later in the extract where an image decodes later in the dev server |
| Search open (grow from the key, TV raster, typed placeholder) | click on the search key | `motion/menu-open.jpg` | same window, raster and floppy; under the window's backdrop blur each screenshot takes 300-450 ms on both sides, so read the measured offsets, not the row labels. The floppy label shows the neutral wordmark because the menu data has no logo field |
| Open project: tiles pixelate, surface zooms 2.8x, gallery drops | click on the tile nearest the centre | `motion/project-open.jpg` | same |
| Case enter: hero blocks resolve from the mosaic and rise | stage phase becomes `case` | `motion/case-enter.jpg` | same |
| Case close: Back pill, dome restarts with tiles flying in | click on the Back pill | `motion/case-close.jpg` | same (the original's later rows were captured later because its screenshots took longer; compare the measured offsets) |

## Differences that remain

- **Neutral data, loader wordmark:** the neutral demo has no authored Lottie wordmark, so `logo-animation.ts` takes the
  source's own fallback path and shows the static wordmark image right after the load reveal; the buttons and copy then
  arrive about 3 s earlier than in the source. With `entry.logo.lottieSrc` the same file plays the Lottie exactly like the
  source (sheet `loader-load.jpg`).
- **Neutral data, audio:** the neutral demo has no music, podcast or notification sound files, so the audio buttons do
  nothing and the notification ping is silent (`SOUND.src = "data:,"`); with real files they behave like the source.
- **Neutral data, reel:** no reel video; the video reveal falls back to its 3 s timer like the source does when the video
  fails, showing the poster.
- **Brand-only parts removed:** the Awwwards ribbon, the crawlable plain-text overview (`PlainOverview`) and the boot component (`EngineBoot`, replaced by the page's mount) are not rendered by the copied `Experience.tsx`.
- **Host styles:** the copied root element of every component (or its `.stage` frame) carries `data-rk-garcy`, which scopes the
  copied CSS to that root and its subtree (so it works under any style, with no wrapper element); the showcase's Tailwind preflight is neutralised inside it by each component's `defaults.css` (user-agent values restored with zero specificity), so the copied CSS sees the same defaults
  as in the source.

Reduced motion follows the source everywhere because the same code runs.
