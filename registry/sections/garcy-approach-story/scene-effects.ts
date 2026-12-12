import { ctx2d, settle } from "./dom";

type Effect = { done: Promise<unknown>; cancel: () => void };

let masks: string[] | undefined;
/** Seventeen cached ordered-dither masks dissolve live DOM without screenshots. */
function ditherMasks(): string[] {
  if (masks) return masks;
  const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 32;
  const ctx = ctx2d(canvas);
  masks = Array.from({ length: 17 }, (_, level) => {
    ctx.clearRect(0, 0, 32, 32);
    ctx.fillStyle = "#fff";
    bayer.forEach((value, i) => { if (value >= level) ctx.fillRect((i % 4) * 8, Math.floor(i / 4) * 8, 8, 8); });
    return `url("${canvas.toDataURL()}")`;
  });
  return masks;
}

function setMask(element: HTMLElement, mask: string) {
  element.style.maskImage = mask;
  element.style.maskSize = mask ? "32px 32px" : "";
}

export function flyAwayInPixels(element: HTMLElement, reduced: boolean): Effect {
  const textures = ditherMasks();
  let frame = 0, finished = false, resolve: () => void = () => {};
  const duration = reduced ? 180 : 1450, start = performance.now();
  const animation = element.animate(
    reduced ? [{ opacity: 1 }, { opacity: 0 }] : [{ translate: "0 0", opacity: 1 }, { translate: "0 -115vh", opacity: 0 }],
    { duration, easing: "cubic-bezier(.55,0,.8,.4)", fill: "forwards" },
  );
  const done = new Promise<void>((r) => { resolve = r; });
  function finish() {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(frame);
    resolve();
  }
  function draw(now: number) {
    const p = Math.min(1, (now - start) / duration);
    const level = Math.min(16, Math.floor(Math.max(0, (p - 0.15) / 0.85) * 17));
    if (!reduced) setMask(element, textures[level]);
    if (p < 1) frame = requestAnimationFrame(draw);
  }
  frame = requestAnimationFrame(draw);
  animation.finished.then(finish, finish);
  return { done, cancel() { finish(); animation.cancel(); setMask(element, ""); } };
}

export function scatterInPixels(elements: HTMLElement[], reduced: boolean, startDelay = 0): Effect {
  const effects = elements.map((element) => {
    const textures = ditherMasks();
    const duration = reduced ? 160 : 1100 + Math.random() * 450, delay = reduced ? 0 : startDelay + Math.random() * 160;
    const animation = element.animate(
      reduced
        ? [{ opacity: 1 }, { opacity: 0 }]
        : [
            { translate: "0 0", rotate: "0deg", opacity: 1 },
            { translate: `${(Math.random() - 0.5) * 60}vw -125vh`, rotate: `${(Math.random() - 0.5) * 45}deg`, opacity: 0 },
          ],
      { duration, delay, easing: "cubic-bezier(.45,0,.8,.3)", fill: "forwards" },
    );
    let frame = 0;
    const start = performance.now() + delay;
    function draw(now: number) {
      const p = Math.max(0, Math.min(1, (now - start) / duration));
      if (!reduced) setMask(element, textures[Math.min(16, Math.floor(p * p * 17))]);
      if (p < 1) frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return { done: settle(animation), cancel() { cancelAnimationFrame(frame); animation.cancel(); setMask(element, ""); } };
  });
  return { done: Promise.all(effects.map((e) => e.done)), cancel() { effects.forEach((e) => e.cancel()); } };
}

/** Lift visible cards out of the clipped carousel, then fly text and cards away. */
export function departStory(viewport: HTMLElement, textElements: HTMLElement[], cards: HTMLElement[], reduced: boolean): Effect {
  const rect = viewport.getBoundingClientRect(), layer = document.createElement("div");
  layer.className = "story-departure";
  viewport.append(layer);
  const visible = cards
    .map((card) => ({ card, rect: card.getBoundingClientRect(), opacity: card.style.opacity }))
    .filter(({ rect: r }) => r.right > rect.left && r.left < rect.right);
  const clones = visible.map(({ card, rect: r }) => {
    const clone = card.cloneNode(true) as HTMLElement;
    clone.querySelectorAll("canvas").forEach((c) => c.remove());
    clone.classList.remove("card-resolving");
    Object.assign(clone.style, {
      position: "absolute", left: `${r.left - rect.left}px`, top: `${r.top - rect.top}px`,
      width: `${r.width}px`, height: `${r.height}px`, transform: "none", opacity: "1", backdropFilter: "none",
    });
    layer.append(clone);
    card.style.opacity = "0";
    return clone;
  });
  const textEffects = textElements.map((el) => flyAwayInPixels(el, reduced));
  const cardEffect = scatterInPixels(clones, reduced, 300);
  return {
    done: Promise.all([...textEffects.map((e) => e.done), cardEffect.done]),
    cancel() {
      textEffects.forEach((e) => e.cancel());
      cardEffect.cancel();
      layer.remove();
      visible.forEach(({ card, opacity }) => { card.style.opacity = opacity; });
    },
  };
}
