import { pixelCard } from "@registry/ui/garcy-project-tile/component";

const settle = (a: Animation) => a.finished.then(() => undefined, () => undefined);
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The window grows out of the control that opened it (650ms). */
export function growFrom(origin: Element | null, panel: HTMLElement) {
  if (reduced() || !origin) return undefined;
  const from = origin.getBoundingClientRect();
  const to = panel.getBoundingClientRect();
  if (!from.width || !to.width) return undefined;
  return panel.animate(
    [
      {
        transform: `translate(${from.x + from.width / 2 - to.x - to.width / 2}px,${from.y + from.height / 2 - to.y - to.height / 2}px) scale(${from.width / to.width},${from.height / to.height})`,
        opacity: 0.35,
        borderRadius: "24px",
      },
      { transform: "translate(0,0) scale(1,1)", opacity: 1, borderRadius: "12px" },
    ],
    { duration: 650, easing: "cubic-bezier(.22,1,.36,1)" },
  );
}

/** Choosing a result: the window pixelates (900ms) while zooming 2.8x (650ms). Returns a finish fn. */
export async function zoomOut(panel: HTMLElement) {
  const effect = pixelCard(panel);
  await effect.prepare();
  const start = performance.now();
  let frame = 0;
  const pixels = (now: number) => {
    const p = Math.min(1, (now - start) / 900);
    effect.set(1 - p * 0.95);
    if (p < 1) frame = requestAnimationFrame(pixels);
  };
  if (!reduced()) frame = requestAnimationFrame(pixels);
  const zoom = panel.animate([{ transform: "scale(1)" }, { transform: "scale(2.8)" }], { duration: reduced() ? 0 : 650, easing: "cubic-bezier(.65,0,.25,1)", fill: "forwards" });
  await settle(zoom);
  return () => {
    cancelAnimationFrame(frame);
    effect.dispose();
    zoom.cancel();
  };
}

/** The whole dialog then drops below the screen and fades (950ms). */
export function dropDialog(dialog: HTMLElement) {
  const drop = dialog.animate([{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(110%)", opacity: 0 }], {
    duration: reduced() ? 100 : 950,
    easing: "cubic-bezier(.76,0,.24,1)",
    fill: "forwards",
  });
  return settle(drop).then(() => () => drop.cancel());
}
