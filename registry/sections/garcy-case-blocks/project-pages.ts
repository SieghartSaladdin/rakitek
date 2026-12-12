import { PROJECTS } from "./content";
import { $, $$, type Motion } from "./dom";
import { pixelCard, type PixelCard } from "./card-effects";
import { doc } from "./scope";

const SERVICE_PATHS = ["/best-branding/", "/websites/", "/mobile-apps-saas-design/", "/full-product-design/"];
type Prepared = { effect: PixelCard; ready: Promise<void> };

function resolveDeferred(page: ParentNode) {
  page.querySelectorAll<HTMLImageElement>("[data-defer-src]").forEach((img) => { img.src = img.dataset.deferSrc ?? ""; delete img.dataset.deferSrc; });
}
function revealPoster(video: HTMLVideoElement | null) {
  if (video?.dataset.deferPoster) { video.poster = video.dataset.deferPoster; delete video.dataset.deferPoster; }
}

/** Case studies: blocks pixel-resolve and rise in as they scroll into view; videos play only when visible. */
export function createProjectPages(reduced: Motion, onBack: () => void) {
  const root = $(".case-studies");
  let observer: IntersectionObserver | undefined, warmObserver: IntersectionObserver | undefined;
  let effects = new WeakMap<HTMLElement, Prepared>(), active = false, paused = reduced.matches, generation = 0, animations: Animation[] = [];
  const visibleVideos = new Set<HTMLVideoElement>();
  let firstStart = true, serviceOrigin: string | null = null;
  try {
    const ref = new URL(document.referrer);
    if (ref.origin === location.origin && /^\/projects\/[^/]+\/?$/.test(location.pathname) && SERVICE_PATHS.includes(ref.pathname)) serviceOrigin = ref.pathname;
  } catch { /* no referrer */ }
  const back = () => {
    if (!serviceOrigin) return onBack();
    if (history.length > 1) history.back();
    else location.assign(serviceOrigin);
  };
  if (serviceOrigin) $$<HTMLAnchorElement>(".case-back,.case-return", root).forEach((link) => {
    link.href = serviceOrigin as string;
    const label = link.querySelector("span");
    if (label) label.textContent = "Back to service";
  });
  function media() {
    root.querySelectorAll<HTMLVideoElement>("video").forEach((v) => {
      if (active && !paused && !document.hidden && visibleVideos.has(v)) {
        if (!v.src && v.dataset.src) { v.src = v.dataset.src; v.load(); }
        v.play().catch(() => {});
      } else v.pause();
    });
  }
  function prepareBlock(block: HTMLElement) {
    let prepared = effects.get(block);
    if (prepared) return prepared;
    block.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => { img.loading = "eager"; });
    revealPoster(block.querySelector("video"));
    const effect = pixelCard(block);
    prepared = { effect, ready: effect.prepare() };
    effects.set(block, prepared);
    return prepared;
  }
  async function reveal(block: HTMLElement, run: number) {
    if (reduced.matches) { block.classList.add("case-revealed"); return; }
    const { effect, ready } = prepareBlock(block);
    await ready;
    if (run !== generation) { block.querySelector(".card-pixels")?.remove(); return; }
    effect.set(0);
    block.classList.add("case-revealed");
    animations.push(block.animate([{ transform: "translateY(100px)", opacity: 0.3 }, { transform: "translateY(0)", opacity: 1 }], { duration: 1100, easing: "cubic-bezier(.16,1,.3,1)" }));
    const start = performance.now();
    function tick(now: number) {
      if (run !== generation) return;
      const p = Math.min(1, (now - start) / 1400);
      effect.set(p);
      if (p < 1) requestAnimationFrame(tick);
      else { block.querySelector(".card-pixels")?.remove(); effects.delete(block); }
    }
    requestAnimationFrame(tick);
  }
  function start(slug: string) {
    reset();
    active = true;
    root.hidden = false;
    root.inert = false;
    const run = generation;
    const page = root.querySelector<HTMLElement>(`[data-case="${slug}"]`);
    if (!page) return;
    page.hidden = false;
    resolveDeferred(page);
    root.scrollTop = 0;
    root.focus({ preventScroll: true });
    const project = PROJECTS.find((p) => p.slug === slug);
    document.title = project?.meta.title ?? `${project?.name} — garcy.studio`;
    const directLanding = firstStart && document.documentElement.dataset.project === slug;
    firstStart = false;
    for (const block of [...(page.querySelector(".case-hero")?.children ?? [])] as HTMLElement[]) {
      block.dataset.revealed = "true";
      revealPoster(block.querySelector("video"));
      if (directLanding) block.classList.add("case-revealed");
      else reveal(block, run);
    }
    warmObserver = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { prepareBlock(e.target as HTMLElement); warmObserver?.unobserve(e.target); }
    }, { root, rootMargin: "75% 0px", threshold: 0 });
    observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const target = e.target as HTMLElement, v = target.querySelector("video");
        if (v) {
          if (e.isIntersecting) { revealPoster(v); visibleVideos.add(v); } else visibleVideos.delete(v);
          media();
        }
        if (e.isIntersecting && !target.dataset.revealed) { target.dataset.revealed = "true"; reveal(target, run); }
      }
    }, { root, threshold: 0.01 });
    page.querySelectorAll<HTMLElement>(".case-block").forEach((block) => { warmObserver?.observe(block); observer?.observe(block); });
    const cover = page.querySelector(".case-cover");
    if (cover?.querySelector("video")) observer.observe(cover);
  }
  function reset() {
    generation++;
    active = false;
    observer?.disconnect();
    warmObserver?.disconnect();
    effects = new WeakMap();
    visibleVideos.clear();
    animations.forEach((a) => a.cancel()); animations = [];
    media();
    root.hidden = true;
    root.inert = true;
    root.querySelectorAll<HTMLElement>(".case-page").forEach((p) => { p.hidden = true; });
    root.querySelectorAll<HTMLElement>(".case-block,.case-hero>*").forEach((b) => {
      delete b.dataset.revealed;
      b.classList.remove("case-revealed", "card-resolving");
      b.querySelector(".card-pixels")?.remove();
    });
  }
  root.addEventListener("click", (e) => {
    if (!(e.target as Element).closest(".case-back,.case-return") || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    back();
  });
  root.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.preventDefault(); back(); } });
  doc.addEventListener("visibilitychange", media);
  return { start, reset, setPaused(value: boolean) { paused = value; media(); } };
}
