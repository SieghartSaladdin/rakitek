import { scope } from "./scope";

/** Small DOM + math helpers shared by the engine modules. */
export function $<T extends Element = HTMLElement>(selector: string, root: ParentNode = scope.root): T {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error(`garcy engine: missing ${selector}`);
  return el;
}

export function $$<T extends Element = HTMLElement>(selector: string, root: ParentNode = scope.root): T[] {
  return [...root.querySelectorAll<T>(selector)];
}

export function ctx2d(canvas: HTMLCanvasElement, settings?: CanvasRenderingContext2DSettings) {
  return canvas.getContext("2d", settings) as CanvasRenderingContext2D;
}

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const ease = (n: number) => smooth(clamp(n));

export type Motion = MediaQueryList;
export const reducedMotion = (): Motion => matchMedia("(prefers-reduced-motion: reduce)");

/** Event target as Element (or null), for `closest` checks. */
export const targetEl = (event: Event) => (event.target instanceof Element ? event.target : null);

/** Wheel delta normalised to pixels. */
export function wheelPixels(event: WheelEvent, delta = event.deltaY) {
  return delta * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
}

export const settle = (animation: Animation) => animation.finished.then(() => undefined, () => undefined);

/** Shuffle a copy (Fisher–Yates). */
export function shuffle<T>(values: readonly T[]): T[] {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Measure the alphabetic baseline of an inline element with a zero-size marker. */
export function baselineOf(el: Element): number {
  const marker = document.createElement("span");
  marker.style.cssText = "display:inline-block;width:0;height:0;padding:0;margin:0;vertical-align:baseline";
  el.append(marker);
  const top = marker.getBoundingClientRect().top;
  marker.remove();
  return top;
}

export function applyTransform(text: string, transform: string) {
  if (transform === "uppercase") return text.toLocaleUpperCase("en");
  if (transform === "lowercase") return text.toLocaleLowerCase("en");
  return text;
}
