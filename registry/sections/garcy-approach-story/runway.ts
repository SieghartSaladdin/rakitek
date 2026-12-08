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
  let scale = 1, frame = 0;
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
      [...(rail.firstElementChild?.children ?? [])].slice(0, 4).forEach((card, i) => {
        const c = clamp((p - 2.8 - i * 0.045) / 0.4);
        (card as HTMLElement).style.transform = `translateX(${(1 - ease(c)) * innerWidth * 1.05}px)`;
        (card as HTMLElement).style.opacity = String(Math.min(1, c * 5));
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
  };
}
