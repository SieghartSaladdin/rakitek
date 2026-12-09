import { pixelCard, type PixelCard } from "@registry/ui/garcy-project-tile/component";

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const ease = (n: number) => {
  const t = clamp(n);
  return t * t * (3 - 2 * t);
};

export interface RunwayParts {
  scroller: HTMLElement;
  viewport: HTMLElement;
  copy: HTMLElement;
  title: HTMLElement;
  wall: HTMLElement | null;
  rail: HTMLElement | null;
  onProgress: (p: number) => void;
}

/** Scroll-driven staging: copy highlights then shrinks, title appears, logos rise, testimonial cards sweep in. */
export function runRunway({ scroller, viewport, copy, title, wall, rail, onProgress }: RunwayParts) {
  const words = [...copy.querySelectorAll<HTMLElement>("[data-word]")];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let scale = 1, frame = 0;
  // The first four testimonial cards resolve from a coarse mosaic as they sweep in.
  let pixels: PixelCard[] | null = null;
  const fit = () => {
    copy.style.transform = "";
    copy.style.fontSize = "";
    const available = viewport.clientHeight - 155;
    if (copy.scrollHeight > available) copy.style.fontSize = `${Math.max(15, (parseFloat(getComputedStyle(copy).fontSize) * available) / copy.scrollHeight)}px`;
    scale = innerWidth < 700 ? 0.45 : Math.min(0.59, 400 / copy.offsetWidth);
    render();
  };
  function render() {
    const narrow = innerWidth < 700, vh = viewport.clientHeight;
    const p = scroller.scrollTop / vh;
    const highlight = clamp(p / 1.2);
    words.forEach((w, i) => w.toggleAttribute("data-lit", i < Math.max(6, highlight * words.length)));
    const shrink = ease((p - 1.25) / 0.6), cards = ease((p - 2.3) / 0.4);
    copy.style.transform = `translateY(${narrow ? -cards * 190 : 0}px) scale(${1 - (1 - scale) * shrink})`;
    copy.style.opacity = String((1 - 0.22 * shrink) * (narrow ? 1 - shrink : 1));
    title.style.setProperty("--title-shift", `${-cards * vh * (narrow ? 0.36 : 0.118)}px`);
    title.style.opacity = String(clamp((p - 1.75) / 0.2));
    title.style.visibility = p > 1.7 ? "visible" : "hidden";
    if (wall) {
      const enter = ease((p - 2.0) / 0.3);
      wall.style.transform = `translateY(${(1 - enter) * 110 - cards * vh * (narrow ? 0.43 : 0.3)}px)`;
      wall.style.opacity = String(enter);
    }
    if (rail) {
      rail.style.opacity = String(clamp((p - 2.78) / 0.12));
      rail.inert = p < 2.8;
      const cards = [...(rail.firstElementChild?.firstElementChild?.children ?? [])].slice(0, 4) as HTMLElement[];
      if (p > 2.0 && !pixels) {
        pixels = cards.map(pixelCard);
        Promise.all(pixels.map((px) => px.prepare())).then(render);
      }
      cards.forEach((card, i) => {
        const c = clamp((p - 2.8 - i * 0.045) / 0.4);
        card.style.transform = `translateX(${(1 - ease(c)) * innerWidth * 1.05}px)`;
        card.style.opacity = String(Math.min(1, c * 5));
        pixels?.[i]?.set(reduced ? 1 : c ** 1.8);
      });
    }
    onProgress(p);
  }
  const onScroll = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(render);
  };
  scroller.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", fit);
  fit();
  return () => {
    cancelAnimationFrame(frame);
    scroller.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", fit);
    pixels?.forEach((px) => px.dispose());
  };
}
