# Motion parity: garcy-studio-demo-page

Static fidelity (`REPORT.md`) cannot see motion. This file audits every effect, transition, keyframe,
hover and pointer behaviour of the original engine (`src/engine/**`, `src/styles/*.css` of
`agency-portfolio/garcy-studio-nextjs`) against the registry component that owns it.

- **Before**: state at `ff88dda` (static extraction, 0 FAIL).
- **After**: state on `fix/garcy-motion`.
- Timings below are the original's numbers, ported verbatim (duration / delay / easing / cell sizes).

## Summary

| | Before | After |
| --- | ---: | ---: |
| `same` | 15 | 59 |
| `different` | 18 | 2 (#7, #62, intentional) |
| `missing` | 24 | 1 (#57) |
| Rows | 57 | 62 |

Rows 58-62 (open project → case page) were added on `fix/garcy-case-scene`; their "Before" is
`48e7575`, where clicking a tile zoomed into it and then left an empty black stage.

Not identical after the fix:

- **#7 text wordmark**: the original wordmark is an authored brand Lottie. With `lottieSrc` the extract now plays a Lottie exactly like the original (frame-75 bounds, bottom-dot correction, play once, then buttons, then hover pixelation). The neutral demo has no brand Lottie, so the text fallback mirrors its beat instead: empty while loading, a dot drops and bounces, then bursts into the word, 3040 ms total (76 frames at 25 fps), then the buttons arrive.
- **#62 case chrome**: the original hides its audio controls on a case page. The extract hides the spotlight, joy label and motion toggle the same way, but keeps the audio dock, because removing it would unmount the players and stop the music. The neutral demo has no audio, so nothing shows.
- **#57 motion toggle**: the chrome pause button does not yet freeze the scenes. The original pauses the tornado spin, dome inertia, carousel inertia and the finale mark through a scene-wide `setPaused`. That needs a `paused` prop on every scene section and was left out of this pass.

Known measurement noise: the original hides the stage until its engine boots (about 300-500 ms of
white at t = 0 on a cold load, see `studio-final` and `loader-load`) and decodes its own same-origin
assets, while the extract loads neutral remote images. Scene-relative timing matches; absolute
offsets from navigation can differ by that boot time. The extract frames were taken against
`next dev`, so a scene mount can hold the main thread and push a frame 100-300 ms late (for example
`navigate-result` at 1100 ms).

## Audit

| # | Effect (original source, timing) | Registry owner | Before | After |
| --- | --- | --- | --- | --- |
| 1 | Stage cursor spotlight: `.spotlight` z 8, radial 360 px at `--light-x/y`, opacity 650 ms, rAF-throttled pointermove, fine pointer and motion allowed (`entry/atmosphere.ts setupSpotlight`, `opening.css`) | `templates/garcy-stage-shell` `spotlight` | missing | same |
| 2 | Projects-phase deep spotlight: darker radial (0 → 7% at 30% → 65%), always on, masked clear by a 240x140 ellipse above the controls (`projects-final.css`, `case.css`) | stage-shell `spotlightTone="deep"` | missing | same |
| 3 | Entry dithered spotlight: canvas baked at 3 px cells, 5 levels, gain 1.14, 240 px soft mask, opacity .9 over 450 ms, rebaked on resize | `sections/garcy-intro-loader` `spotlight` | missing | same |
| 4 | Loading reveal: Bayer dither 4→3→2 px cells, 6/12/24 levels, min 1600 ms, 4.5 s asset cap | intro-loader | same | same |
| 5 | Ambient mosaic: 65 ms ticks, smoothstep between targets (0.45 → 0.12-0.2 ↔ 0.36-0.5, 1800-5200 ms), width cap 1440, block 2 + 10a, 120 ms linear opacity, stops when hidden/reduced | intro-loader `dither.ts` | different (1600 cap, height divided by block, 700 ms opacity, ran under reduced motion) | same |
| 6 | Load sequence: still fades in (700 ms) with the 2 px dither on top → wordmark plays to the end → buttons (`entry-actions-in` 900 ms) and copy (`entry-copy-in` 900 ms) | intro-loader | different (buttons and copy appeared with the still) | same |
| 7 | Wordmark: Lottie 76 f at 25 fps, bounds from frame 75, bottom-dot translate on every frame | intro-loader `wordmark.tsx` | different (last-frame bounds, no dot correction; text filled with load progress) | different (intentional): same with `lottieSrc`; the text fallback only mirrors the beat |
| 8 | Wordmark hover: rasterised once, pixelates 420 ms / resolves 950 ms, block 1 + 14v, ease-out cubic | intro-loader `logo-pixels.ts` | missing | same |
| 9 | Enter buttons: shared pixel pulse (650 ms, block sin(πp)·12, fade-in 4p) into highlight | intro-loader `actions.tsx` via `usePixelPulse` | different (instant CSS hover colour) | same |
| 10 | Entry leave: opening starts underneath, entry fades 700 ms, removed at 750 ms | intro-loader `.leaving` + page hold 750 ms | different (hard unmount) | same |
| 11 | Reel reveal: layer holds the loader still, fades 1400 ms `cubic-bezier(.4,0,.2,1)` on the first video frame, 3 s fallback; plain black on replay | `sections/garcy-notification-stack` `revealImageSrc`, `revealReel` | different (CSS 1400 ms `ease` on mount, dark layer) | same |
| 12 | Delivery clock: first at 1000 ms, then every 1900 ms; advances only while visible and no dialog is open (≤100 ms per frame) | notification-stack `deliveryClock`, `paused` | different (plain timers, never paused) | same |
| 13 | Ready 600 ms after the last card | notification-stack `settleMs` | different (ready on last card) | same |
| 14 | Arrival bounce: 560 ms, scale .015 → 1.10 → .97 → 1.012 → 1 | notification-stack | same | same |
| 15 | Stack/fan layout: 13.5 px depth step, scale −.055 per depth, 520 ms transform transition | notification-card + stack | same | same |
| 16 | Touch: first tap fans the stack, second continues; Esc collapses; leaving keeps it open while focused | notification-stack | different | same |
| 17 | Card drop: tip 17%, fall `innerHeight + 250`, rotations −13/9/−7/15, 1000 ms, 100 ms stagger, `cubic-bezier(.55,0,.9,.45)` | notification-stack | same | same |
| 18 | Opening screen drop `translate3d(0,105%,0)`, 1100 ms, 850 ms delay, `cubic-bezier(.76,0,.24,1)` | notification-stack `exitDrop` | missing | same |
| 19 | Tornado start gated on image decode (2 s cap); tornado imagery decoded from entry | tornado-gallery, page preload | missing | same |
| 20 | Tornado rise / assemble / spin / drag / keys / horizontal wheel | tornado-gallery `tornado.ts` | same | same |
| 21 | Headline pixel reveal: 2x raster, 8→4→2 px noise cells at 30/65%, 1900 ms, 1300 ms after start; hold 1500 ms; "for" flips (max-width 650, opacity 650, transform 850 ms) | `ui/garcy-pixel-headline` | same | same |
| 22 | Continue unlocks 850 ms after the insert lands | tornado-gallery via headline `onComplete` | different (fixed 5600 ms timer) | same |
| 23 | Headline hover hides the insert, leaving replays the reveal | pixel-headline | same | same |
| 24 | Tornado leave: cards fly up/out 1500 ms, 22 ms stagger, `cubic-bezier(.55,0,.8,.4)`; title/hint/arrow fade 400 ms | tornado-gallery `exitAnimation` | missing | same |
| 25 | Dome arrival: tiles fly in from beyond the edges, 1450 ms, ≤160 ms random delay, `cubic-bezier(.2,.7,.25,1)` | project-dome | same | same |
| 26 | Dome scene fade-in 500 ms, inert until tiles land | project-dome | missing | same |
| 27 | Dome continue: tiles fly out 1200 ms `cubic-bezier(.45,0,.8,.3)`, then the backdrop fades 500 ms over the story | project-dome + page | missing | same |
| 28 | Open project: tiles pixelate 900 ms, surface zooms 2.8x 650 ms `cubic-bezier(.65,0,.25,1)` into the tile, gallery drops 110% 950 ms | project-dome `exit.ts` | missing | same |
| 29 | Dome back: tiles vanish at once, backdrop fades 500 ms over the restored, formed tornado | page + dome `visible` + tornado `resume` | missing (hard swap to a fresh tornado) | same |
| 30 | Barrel warp, lens push and image drift under the cursor | project-dome | same | same |
| 31 | Story fade-in 1400 ms (not when handed over from the dome) | approach-story `fadeIn` | missing | same |
| 32 | Story copy pixel reveal per line, 800 ms, 95 ms stagger | approach-story via `pixelRevealWords` | missing | same |
| 33 | Copy highlight by scroll, 140 ms linear colour | approach-story | same | same |
| 34 | Story title: 1900 ms reveal, gap opens at 3400 ms, "don't" flips at 3650 ms (800 ms width/margin, 400 ms opacity, 1000 ms `cubic-bezier(.16,1,.3,1)` from translateY(23px) rotateX(−95deg) scale(1.18)) | pixel-headline `insertMotion="unfold"` | different (single-step moment flip) | same |
| 35 | Logos rise; first four testimonial cards sweep in individually (0.045 stagger) | approach-story `runway.ts` | different (whole track moved as one card) | same |
| 36 | Testimonial card mosaic while sweeping in (block 28(1−p)², p^1.8) | runway + `pixelCard` (project-tile) | missing | same |
| 37 | Logo swap through a pixelated vertical slide, 1000 ms, block sin(πp)·8 | client-logo-wall | same | same |
| 38 | Testimonial drag, inertia (0.92), parallax ±22 px, 336 px key paging | testimonial-rail | same | same |
| 39 | Play key pixel hover: 90 px sample, cells sin(πp)·7, warm tint, 650 ms | person-chip `play-pixels.ts` | missing | same |
| 40 | Story depart: copy/title/logos fly 115vh in 1450 ms dissolving through 17 Bayer masks after 15%; visible cards lifted out and scattered (1100-1550 ms, 300 ms delay, ±30vw, ±22.5deg) | approach-story `depart.ts` | missing | same |
| 41 | Finale: copy reveal 1000 ms / 90 ms; title at 1600 ms, pixel reveal 1800 ms (no fade); mark at 3500 ms (scale 1400 ms); cards at 3900 ms slide `(1−p)³·innerWidth` over 1400 ms, 220 ms apart, with mosaic | studio-finale | different (title faded at 1200 ms, cards revealed at mount with a 900 ms canvas and 120 ms stagger, no copy reveal) | same |
| 42 | Team strip drag-to-scroll (6 px threshold) and 290 px arrow keys | studio-finale `draggableStrip` | missing | same |
| 43 | Finale mark spin 45 s linear | studio-finale | same | same |
| 44 | Scene gestures: wheel must travel 45 px after a 180 ms pause; story end → finale, story top ↑ → dome, finale ↑ → testimonials; swipe 45 px; PageDown/End/Space/Arrow keys; horizontal strips keep their swipes | page `scene-input.ts` | missing (buttons only) | same |
| 45 | Back from finale resumes testimonials at the end with the title settled | page + approach-story `resume` | missing | same |
| 46 | Button pixel pulse on glass and keycap buttons (alphabetic baseline, any pointer) | glass-button, keycap-button | different (middle baseline, mouse only) | same |
| 47 | Pixel pulse on continue arrows, chrome motion toggle and audio buttons | continue-arrow, site-chrome | missing | same |
| 48 | Arrow materialises 850 ms (5 → 36 cells, p²) then `next-ready` 950 ms + `next-float` 2400 ms | continue-arrow | same | same |
| 49 | Menu window grows from its trigger: 650 ms `cubic-bezier(.22,1,.36,1)`, opacity .35 → 1, radius 24 → 12 | command-palette `growFrom` | different (CSS rise from below) | same |
| 50 | Menu TV raster: decoded media and words of the screen redrawn, de-pixelated with scanlines and a damped shake, 720 ms | command-palette `raster.ts` | missing | same |
| 51 | Menu CSS: `tv-interference` .75 s steps(6) ending at 0, `menu-background` .6 s, results `menu-expand` .7 s .15 s, floppy `disk-arrival` .9 s | command-palette CSS | different (no results/floppy arrival; TV ended at .065) | same |
| 52 | Stage underlay: blur 1.1 px + saturate .68 (.35 s) and `screen-disruption` .6 s steps(6) for 850 ms | stage-shell `dimmed` / `disrupting` | missing | same |
| 53 | Placeholder typed in at 180 + 45i ms; floppy pixel dissolve 480 ms while typing | command-palette, floppy-disk | same | same |
| 54 | Menu navigate: window pixelates 900 ms + zooms 2.8x 650 ms, dialog drops 110% and fades 950 ms | command-palette `motion.ts` | missing | same |
| 55 | Contact: TV raster on open + `contact-form-in` .65 s | contact-window | different (no raster) | same |
| 56 | Contact steps: fade up and out 140 ms, next step grows from the old height and fades up 360 ms; Enter advances from any field; success check 850 ms | contact-window | different (fade-in only, also on open; Enter relied on native submit) | same |
| 57 | Motion toggle pauses every scene | site-chrome + scenes | missing | missing |
| 58 | Open project → case page: after the zoom (#28) the phase becomes `case`, the route `project/<slug>` is pushed and the case page starts; its three hero blocks stay hidden until snapshotted, then resolve from a 28 px mosaic (block `28(1−p)²`, 1400 ms) while rising from `translateY(100px)`, opacity .3 (1100 ms `cubic-bezier(.16,1,.3,1)`); the cover is decoded during the zoom (`app.ts openProject`, `project-pages.ts start/reveal`) | page `case` scene (`case-scene.tsx`, `#case/<slug>` pushed) + case-hero + case-blocks `caseRevealer` | missing (zoom ended on a blank stage) | same |
| 59 | Case body: blocks snapshot 75% of a screen ahead, reveal at 1% visibility with the same mosaic + rise, inside the case scroller (`project-pages.ts` observers) | case-blocks `revealOnScroll` | different (900 ms canvas pixelation, no rise, 8% threshold) | same |
| 60 | Close: fixed Back pill (20, 58), "Back to projects" and Escape hide the case at once and restart the dome (tiles fly in); the browser back button returns to the dome; there is no next-project link (`closeProject`, `project-pages.ts back`) | page `closeCase` + case-hero `fixedBack` + hash links | missing | same |
| 61 | Case phase input: scene wheel, swipe and key gestures are ignored so the page scrolls natively (wheel, PageDown, Space) (`scene-input.ts` `phase === "case"`) | page `scene-input.ts` | missing | same |
| 62 | Case phase chrome: spotlight, joy label, motion toggle and audio controls hidden from the zoom on; logo and command bar stay (`case.css`) | page `onCase` → stage-shell `spotlight`, site-chrome `showSinceLabel` / `showMotionToggle` | missing | different: the audio dock stays visible (hiding it would unmount the players and stop playback); the neutral demo has no dock |

Reduced motion follows the original everywhere: reveals finish at once, exits become 150-180 ms fades,
the spotlight layers are hidden, the ambient mosaic and wordmark burst do not run.

## Frame pairs (original left, extract right)

All sheets are 1280x800 captures scaled to 40%, taken with identical CDP input at fixed offsets
after the action (`motion/<scenario>-<label>.jpg`).

| Scenario | Sheets |
| --- | --- |
| Loader reveal, wordmark, buttons; spotlight | `motion/loader-load.jpg`, `motion/loader-spotlight.jpg` |
| Enter → entry fade → reel reveal → notifications | `motion/enter-enter.jpg` |
| Stack ready, hover fan, wheel → cards and screen drop → tornado | `motion/opening-ready.jpg`, `motion/opening-hover.jpg`, `motion/opening-drop.jpg` |
| Tornado rise, headline reveal; wheel → tornado leave → dome | `motion/moment-rise.jpg`, `motion/moment-leave.jpg` |
| Dome arrival, deep spotlight, Continue → story | `motion/projects-arrive.jpg`, `motion/projects-lens.jpg`, `motion/projects-leave.jpg` |
| Open project zoom | `motion/project-open.jpg` |
| Zoom → case page: hero mosaic + rise, then scroll reveal | `motion/case-enter.jpg` |
| Case Back pill → dome restarts (tiles fly in) | `motion/case-close.jpg` |
| Back: dome → tornado, story ↑ → dome | `motion/back-dome-to-moment.jpg`, `motion/back-story-to-dome.jpg` |
| Story copy, title unfold, cards, wheel → depart → finale | `motion/approach-copy.jpg`, `motion/approach-title.jpg`, `motion/approach-cards-*.jpg`, `motion/approach-depart.jpg` |
| Finale timeline, wheel ↑ → testimonials | `motion/studio-final.jpg`, `motion/studio-back.jpg` |
| Search open, navigate via a result | `motion/menu-open.jpg`, `motion/navigate-result.jpg` |
| Contact open, step morph | `motion/contact-open.jpg`, `motion/contact-morph.jpg` |
| Hover pulses | `motion/hover-glass-button.jpg`, `motion/hover-continue-arrow.jpg` |
