import { GALLERY_IMAGES, STUDIO_PHOTO_ALT } from "./content";
import { $, $$, type Motion } from "./dom";
import { draggableStrip, pixelCard } from "./card-effects";
import { pixelReveal, wrapWords } from "./pixel-text";

export type Finale = ReturnType<typeof createFinal>;

/** Studio finale: copy reveal → title → spinning joy mark → team cards slide in. */
export function createFinal(reduced: Motion) {
  const root = $(".final-scene"), copy = $(".final-copy", root), title = $(".final-title", root);
  root.style.setProperty("--grain", getComputedStyle($(".story-viewport, .final-scene")).getPropertyValue("--grain"));
  const track = $(".team-track", root);
  // Studio photos extend the strip; studio-3/4 duplicate the interior card.
  const skip = ["/assets/tornado/studio-3.webp", "/assets/tornado/studio-4.webp"];
  GALLERY_IMAGES.filter((item) => item.group === "studio-photos" && !skip.includes(item.src)).forEach((item) => {
    const card = document.createElement("article");
    card.className = "team-card";
    const image = new Image();
    image.dataset.deferSrc = item.src;
    image.alt = STUDIO_PHOTO_ALT.text;
    image.loading = "eager";
    image.decoding = "async";
    image.width = 282;
    image.height = 361;
    card.append(image);
    track.append(card);
  });
  const tomLink = track.querySelector<HTMLAnchorElement>(".tom-profile-link");
  tomLink?.closest(".team-card")?.addEventListener("click", (event) => {
    if (!(event.target as Element).closest("a") && !event.defaultPrevented) tomLink.click();
  });
  const cards = $$(".team-card", root), pixels = cards.map(pixelCard);
  [copy, title].forEach(wrapWords);
  draggableStrip($(".team-strip", root));
  let generation = 0, timers: number[] = [], cleanups: (() => void)[] = [], frame = 0, active = false, paused = reduced.matches;
  function reset() {
    generation++;
    active = false;
    timers.forEach(clearTimeout); timers = [];
    cleanups.forEach((f) => f()); cleanups = [];
    cancelAnimationFrame(frame);
    root.classList.remove("final-active", "final-title-ready", "final-joy-ready");
    root.inert = true;
    root.setAttribute("aria-hidden", "true");
    cards.forEach((c) => { c.style.transform = ""; c.style.opacity = "0"; });
  }
  function start() {
    reset();
    const run = generation;
    active = true;
    root.inert = false;
    root.setAttribute("aria-hidden", "false");
    root.classList.add("final-active");
    root.querySelectorAll<HTMLImageElement>("[data-defer-src]").forEach((img) => {
      img.loading = "eager";
      img.src = img.dataset.deferSrc ?? "";
      delete img.dataset.deferSrc;
    });
    root.focus({ preventScroll: true });
    cleanups.push(pixelReveal(copy, { duration: 1000, stagger: 90, reduced: reduced.matches }));
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(() => { if (active) fn(); }, reduced.matches ? 0 : ms));
    later(() => {
      root.classList.add("final-title-ready");
      cleanups.push(pixelReveal(title, { duration: 1800, reduced: reduced.matches }));
    }, 1600);
    later(() => root.classList.add("final-joy-ready"), 3500);
    later(async () => {
      // Offscreen lazy images must never hold the whole strip invisible.
      let deadline = 0;
      await Promise.race([Promise.allSettled(pixels.map((p) => p.prepare())), new Promise((r) => { deadline = window.setTimeout(r, 1200); })]);
      clearTimeout(deadline);
      if (!active || run !== generation) return;
      const time = performance.now();
      function tick(now: number) {
        if (!active) return;
        let done = true;
        cards.forEach((c, i) => {
          const p = reduced.matches || paused ? 1 : Math.max(0, Math.min(1, (now - time - Math.min(i, 4) * 220) / 1400));
          if (p < 1) done = false;
          c.style.opacity = String(Math.min(1, p * 5));
          c.style.transform = `translateX(${(1 - p) ** 3 * innerWidth}px)`;
          pixels[i].set(p);
        });
        if (!done) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    }, 3900);
  }
  return { start, reset, setPaused(value: boolean) { paused = value; root.classList.toggle("motion-paused", value); } };
}
