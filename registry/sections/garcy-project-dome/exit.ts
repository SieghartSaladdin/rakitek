import { pixelCard } from "@registry/ui/garcy-project-tile/component";
import { flightOffset } from "./dome-math";

const settle = (a: Animation) => a.finished.then(() => undefined, () => undefined);

/** One tile flying in from (or out past) the stage edge, away from the centre. */
export function tileFlight(card: HTMLElement, arriving: boolean, duration: number, easing: string) {
  const { dx, dy } = flightOffset(card);
  const away = { translate: `${dx}px ${dy}px`, rotate: `${(Math.random() - 0.5) * 70}deg`, opacity: 0 };
  const home = { translate: "0 0", rotate: "0deg", opacity: 1 };
  return card.animate(arriving ? [away, home] : [home, away], { duration, delay: Math.random() * 160, easing, fill: arriving ? "backwards" : "forwards" });
}

/** Visible tiles fly out past the edges (1200ms). */
export function departTiles(cards: HTMLElement[], reduced: boolean) {
  return Promise.all(
    cards.map((card) =>
      settle(reduced ? card.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: "forwards" }) : tileFlight(card, false, 1200, "cubic-bezier(.45,0,.8,.3)")),
    ),
  );
}

/**
 * Opening a project: every visible tile pixelates (900ms) while the surface zooms 2.8x into the
 * pressed tile (650ms), then the whole gallery drops below the stage (950ms).
 */
export async function zoomIntoTile(root: HTMLElement, surface: HTMLElement, card: HTMLElement, cards: HTMLElement[], reduced: boolean) {
  const bounds = root.getBoundingClientRect();
  const r = card.getBoundingClientRect();
  surface.style.transformOrigin = `${r.left + r.width / 2 - bounds.left}px ${r.top + r.height / 2 - bounds.top}px`;
  const effects = reduced ? [] : cards.map(pixelCard);
  await Promise.all(effects.map((effect) => effect.prepare()));
  const start = performance.now();
  let frame = 0;
  const pixelate = (now: number) => {
    const p = Math.min(1, (now - start) / 900);
    effects.forEach((effect) => effect.set(1 - p * 0.95));
    if (p < 1) frame = requestAnimationFrame(pixelate);
  };
  if (effects.length) frame = requestAnimationFrame(pixelate);
  await settle(
    surface.animate(reduced ? [{ opacity: 1 }, { opacity: 0 }] : [{ transform: "scale(1)" }, { transform: "scale(2.8)" }], {
      duration: reduced ? 150 : 650,
      easing: "cubic-bezier(.65,0,.25,1)",
      fill: "forwards",
    }),
  );
  if (!reduced) await settle(root.animate([{ transform: "translateY(0)" }, { transform: "translateY(110%)" }], { duration: 950, easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards" }));
  cancelAnimationFrame(frame);
  effects.forEach((effect) => effect.dispose());
}
