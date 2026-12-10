import { pixelCard, type PixelCard } from "@registry/ui/garcy-project-tile/component";

const RISE: Keyframe[] = [
  { transform: "translateY(100px)", opacity: 0.3 },
  { transform: "translateY(0)", opacity: 1 },
];

/**
 * Case-study blocks resolve out of a coarse mosaic (1400ms) while they rise 100px into place
 * (1100ms, cubic-bezier(.16,1,.3,1)). A block stays hidden until its snapshot is ready, then gets
 * `data-revealed`. Reduced motion reveals at once.
 */
export function caseRevealer() {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const prepared = new Map<HTMLElement, { effect: PixelCard; ready: Promise<void> }>();
  const animations: Animation[] = [];
  const frames = new Set<number>();
  let live = true;
  const show = (block: HTMLElement) => {
    block.dataset.revealed = "true";
    block.style.removeProperty("visibility");
  };
  /** Snapshot ahead of time so the reveal starts the moment the block scrolls in. */
  const prepare = (block: HTMLElement) => {
    let entry = prepared.get(block);
    if (entry || reduced) return entry;
    const effect = pixelCard(block);
    entry = { effect, ready: effect.prepare() };
    prepared.set(block, entry);
    return entry;
  };
  const reveal = async (block: HTMLElement) => {
    const entry = prepare(block);
    if (!entry) return show(block);
    await entry.ready;
    if (!live) return;
    entry.effect.set(0);
    show(block);
    animations.push(block.animate(RISE, { duration: 1100, easing: "cubic-bezier(.16,1,.3,1)" }));
    const start = performance.now();
    const tick = (now: number) => {
      if (!live) return;
      const p = Math.min(1, (now - start) / 1400);
      entry.effect.set(p);
      if (p < 1) return void frames.add(requestAnimationFrame(tick));
      entry.effect.dispose();
      prepared.delete(block);
    };
    frames.add(requestAnimationFrame(tick));
  };
  const dispose = () => {
    live = false;
    frames.forEach(cancelAnimationFrame);
    animations.forEach((animation) => animation.cancel());
    prepared.forEach(({ effect }) => effect.dispose());
    prepared.clear();
  };
  return { prepare, reveal, dispose };
}

function scrollParent(el: HTMLElement) {
  for (let node = el.parentElement; node && node !== document.body; node = node.parentElement) {
    if (/(auto|scroll)/.test(getComputedStyle(node).overflowY)) return node;
  }
  return null;
}

/** Reveal blocks as they scroll into view (inside the nearest scrolling ancestor, else the viewport). */
export function revealOnScroll(root: HTMLElement, selector: string) {
  const revealer = caseRevealer();
  const scroller = scrollParent(root);
  const warm = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        warm.unobserve(entry.target);
        revealer.prepare(entry.target as HTMLElement);
      }
    },
    { root: scroller, rootMargin: "75% 0px", threshold: 0 },
  );
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        void revealer.reveal(entry.target as HTMLElement);
      }
    },
    { root: scroller, threshold: 0.01 },
  );
  root.querySelectorAll<HTMLElement>(selector).forEach((el) => {
    warm.observe(el);
    observer.observe(el);
  });
  return () => {
    warm.disconnect();
    observer.disconnect();
    revealer.dispose();
  };
}
