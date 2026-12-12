import { CLIENT_LOGOS, LOGO_SRC } from "./content";
import { $, $$, clamp, ctx2d, ease, type Motion } from "./dom";
import { pixelCard } from "./card-effects";
import { pixelLogoSwap, pixelReveal, setupPixelPlay, wrapWords } from "./pixel-text";
import { setupTestimonialLoops } from "./testimonial-videos";
import { departStory } from "./scene-effects";
import { setupCarousel, setupTestimonialDialog } from "./story-carousel";
import { doc, win } from "./scope";

export type Story = ReturnType<typeof createStory>;

/** Approach → clients → testimonials, staged on a native vertical scroll runway. */
export function createStory(reducedMotion: Motion, onSection: (route: string) => void) {
  setupTestimonialLoops();
  const root = $(".story"), viewport = $(".story-viewport", root);
  const copy = $(".story-copy", root), title = $(".story-title", root), wall = $(".logo-wall", root);
  const slider = $(".testimonials", root), track = $(".testimonial-track", root);
  const continueButton = $(".story-continue", root);
  const videos = $$<HTMLVideoElement>("video", root);
  const cardElements = [...track.children] as HTMLElement[];
  const cardPixels = cardElements.slice(0, 4).map(pixelCard);
  let preparedCards = false;
  [copy, title, ...$$(".testimonial-copy", root)].forEach(wrapWords);
  // Static film grain for the viewport overlay (also inherited by the final scene).
  const grain = document.createElement("canvas");
  grain.width = grain.height = 128;
  const g = ctx2d(grain), noise = g.createImageData(128, 128);
  for (let i = 0; i < noise.data.length; i += 4) {
    const value = Math.floor(Math.random() * 256);
    noise.data[i] = noise.data[i + 1] = noise.data[i + 2] = value;
    noise.data[i + 3] = 255;
  }
  g.putImageData(noise, 0, 0);
  viewport.style.setProperty("--grain", `url("${grain.toDataURL()}")`);
  const words = $$("[data-pixel-word]", copy);
  let active = false, paused = reducedMotion.matches, unreveals: (() => void)[] = [], headlineShown = false, copyScale = 1;
  let resizeTimer = 0, progress = 0, lastLogoSlot: HTMLElement | null = null, cycleTimer = 0, scrollFrame = 0;
  let departure: { cancel: () => void; done: Promise<unknown> } | null = null;
  const logoTransitions = new Set<() => void>();
  const slots = CLIENT_LOGOS.slice(0, 11).map((name) => {
    const slot = document.createElement("div");
    slot.className = "logo-slot";
    const img = new Image();
    img.dataset.deferSrc = LOGO_SRC[name];
    img.alt = name;
    slot.dataset.logo = name;
    slot.append(img);
    wall.append(slot);
    return slot;
  });
  let titleTimers: number[] = [], cancelTitle = () => {}, titleHovered = false;
  function clearTitle() { titleTimers.forEach(clearTimeout); titleTimers = []; cancelTitle(); }
  function revealTitle() {
    clearTitle();
    title.classList.remove("space-ready", "dont-ready");
    if (reducedMotion.matches || paused) { title.classList.add("space-ready", "dont-ready"); return; }
    cancelTitle = pixelReveal(title, { duration: 1900, exclude: ".story-insert" });
    titleTimers.push(window.setTimeout(() => { if (active && !titleHovered) title.classList.add("space-ready"); }, 3400));
    titleTimers.push(window.setTimeout(() => { if (active && !titleHovered) title.classList.add("dont-ready"); }, 3650));
  }
  title.addEventListener("pointerenter", (event) => {
    if (!active || !headlineShown || event.pointerType !== "mouse") return;
    titleHovered = true;
    clearTitle();
    title.classList.remove("space-ready", "dont-ready");
  });
  title.addEventListener("pointerleave", (event) => {
    if (!titleHovered || event.pointerType !== "mouse") return;
    titleHovered = false;
    revealTitle();
  });
  function fit() {
    copy.style.transform = "";
    copy.style.fontSize = "";
    const available = viewport.clientHeight - 155;
    if (copy.scrollHeight > available) copy.style.fontSize = `${Math.max(15, (parseFloat(getComputedStyle(copy).fontSize) * available) / copy.scrollHeight)}px`;
    copyScale = innerWidth < 700 ? 0.45 : Math.min(0.59, 400 / copy.offsetWidth);
    render();
  }
  function media() {
    videos.forEach((v) => {
      const bounds = (v.parentElement as HTMLElement).getBoundingClientRect();
      const visible = bounds.right > 0 && bounds.left < innerWidth;
      if (active && progress > 2.8 && visible && !paused && !document.hidden && !dialog.open) { if (v.paused) v.play().catch(() => {}); }
      else if (!v.paused) v.pause();
    });
  }
  function render() {
    if (!active) return;
    const narrow = innerWidth < 700;
    progress = root.scrollTop / viewport.clientHeight;
    const highlight = clamp(progress / 1.2);
    words.forEach((word, i) => { word.style.color = i < Math.max(6, highlight * words.length) ? "#eee" : "#9d9d9d"; });
    const shrink = ease((progress - 1.25) / 0.6), testimonials = ease((progress - 2.3) / 0.4);
    copy.style.transform = `translateY(${narrow ? -testimonials * 190 : 0}px) scale(${1 - (1 - copyScale) * shrink})`;
    copy.style.opacity = String((1 - 0.22 * shrink) * (narrow ? 1 - shrink : 1));
    title.style.setProperty("--title-shift", `${-testimonials * viewport.clientHeight * (narrow ? 0.36 : 0.118)}px`);
    title.style.opacity = String(clamp((progress - 1.75) / 0.2));
    const logoEntrance = ease((progress - 2.0) / 0.3);
    wall.style.transform = `translateY(${(1 - logoEntrance) * 110 - testimonials * viewport.clientHeight * (narrow ? 0.43 : 0.3)}px)`;
    wall.style.opacity = String(logoEntrance);
    slider.style.transform = "none";
    cardElements.forEach((card, i) => {
      const p = i < 4 ? clamp((progress - 2.8 - i * 0.045) / 0.4) : 1;
      card.style.transform = `translateX(${(1 - ease(p)) * innerWidth * 1.05}px)`;
      card.style.opacity = String(Math.min(1, p * 5));
      cardPixels[i]?.set(reducedMotion.matches ? 1 : p ** 1.8);
    });
    slider.style.opacity = String(clamp((progress - 2.78) / 0.12));
    continueButton.classList.toggle("available", progress >= 2.8);
    slider.inert = progress < 2.8;
    wall.inert = logoEntrance < 0.2;
    title.style.visibility = progress > 1.7 ? "visible" : "hidden";
    if (progress > 1.75 && !headlineShown) { headlineShown = true; revealTitle(); }
    if (progress > 2.0 && !preparedCards) { preparedCards = true; Promise.all(cardPixels.map((p) => p.prepare())).then(render); }
    onSection(progress < 1.75 ? "approach" : progress < 2.8 ? "clients" : "testimonials");
    media();
  }
  root.addEventListener("scroll", () => { cancelAnimationFrame(scrollFrame); scrollFrame = requestAnimationFrame(render); }, { passive: true });
  function scheduleCycle() {
    clearTimeout(cycleTimer);
    cycleTimer = window.setTimeout(() => { if (!active) return; cycle(); scheduleCycle(); }, innerWidth < 700 ? 600 + Math.random() * 400 : 950 + Math.random() * 1100);
  }
  function cycle() {
    if (!active || paused || document.hidden || progress < 2.1 || dialog.open) return;
    const candidates = slots.filter((s) => getComputedStyle(s).display !== "none" && s !== lastLogoSlot);
    const slot = candidates[Math.floor(Math.random() * candidates.length)];
    if (!slot) return;
    lastLogoSlot = slot;
    const replacements = CLIENT_LOGOS.filter((name) => !slots.some((s) => s.dataset.logo === name));
    const name = replacements[Math.floor(Math.random() * replacements.length)];
    const img = new Image();
    img.src = LOGO_SRC[name];
    img.alt = name;
    img.decode().then(() => {
      if (!active) return;
      const previous = slot.firstElementChild as HTMLElement;
      slot.dataset.logo = name;
      slot.append(img);
      const finish = pixelLogoSwap(slot, previous, img, () => !active || paused || reducedMotion.matches || document.hidden, () => logoTransitions.delete(finish));
      logoTransitions.add(finish);
    }).catch(() => {});
  }
  const carousel = setupCarousel(slider, videos, reducedMotion, () => paused, media);
  $$(".video-play", root).forEach((button) => setupPixelPlay(button, reducedMotion));
  const dialog = setupTestimonialDialog(root, media);
  const finishLogos = () => { logoTransitions.forEach((finish) => finish()); logoTransitions.clear(); };

  function start(at = 0) {
    wall.querySelectorAll<HTMLImageElement>("[data-defer-src]").forEach((img) => { img.src = img.dataset.deferSrc ?? ""; delete img.dataset.deferSrc; });
    active = true;
    root.inert = false;
    root.setAttribute("aria-hidden", "false");
    root.classList.add("story-active");
    root.scrollTop = at * viewport.clientHeight;
    fit();
    root.focus({ preventScroll: true });
    if (at < 1.75) unreveals.push(pixelReveal(copy, { duration: 800, stagger: 95, reduced: reducedMotion.matches }));
    scheduleCycle();
  }
  function reset() {
    departure?.cancel(); departure = null;
    clearTitle(); titleHovered = false;
    title.classList.remove("space-ready", "dont-ready");
    active = false;
    root.inert = true;
    root.setAttribute("aria-hidden", "true");
    root.classList.remove("story-active");
    root.scrollTop = 0;
    headlineShown = preparedCards = false;
    unreveals.forEach((fn) => fn()); unreveals = [];
    clearTimeout(cycleTimer);
    finishLogos();
    lastLogoSlot = null;
    carousel.stop();
    if (dialog.open) dialog.close();
    media();
  }
  win.addEventListener("resize", () => {
    if (!active) return;
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      unreveals.forEach((fn) => fn());
      clearTitle();
      if (headlineShown) title.classList.add("space-ready", "dont-ready");
      fit();
    }, 120);
  });
  doc.addEventListener("visibilitychange", media);
  const atEnd = () => active && progress >= 3.335 - 3 / viewport.clientHeight;
  async function leave() {
    active = false;
    root.inert = true;
    clearTimeout(cycleTimer); clearTitle(); finishLogos();
    unreveals.forEach((fn) => fn());
    carousel.stop();
    media();
    departure = departStory(viewport, [copy, title, wall], cardElements, reducedMotion.matches || paused);
    await departure.done;
    root.classList.remove("story-active");
    root.setAttribute("aria-hidden", "true");
  }
  function resumeTestimonials() {
    departure?.cancel(); departure = null;
    active = true;
    root.inert = false;
    root.setAttribute("aria-hidden", "false");
    root.classList.add("story-active");
    root.scrollTop = root.scrollHeight - root.clientHeight;
    headlineShown = true;
    title.classList.add("space-ready", "dont-ready");
    fit(); render(); media(); scheduleCycle();
    root.focus({ preventScroll: true });
  }
  function setPaused(value: boolean) {
    paused = value;
    if (value) {
      finishLogos();
      unreveals.forEach((fn) => fn());
      clearTitle();
      if (headlineShown) title.classList.add("space-ready", "dont-ready");
    }
    media();
  }
  return { start, reset, atEnd, leave, resumeTestimonials, setPaused };
}
