type Effect = { done: Promise<unknown>; cancel: () => void };

const settle = (a: Animation) => a.finished.then(() => undefined, () => undefined);
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
let masks: string[] | undefined;

/** Seventeen cached ordered-dither masks (32px tiles of 8px cells) that dissolve live DOM. */
function ditherMasks(): string[] {
  if (masks) return masks;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 32;
  const ctx = canvas.getContext("2d");
  masks = Array.from({ length: 17 }, (_, level) => {
    if (!ctx) return "";
    ctx.clearRect(0, 0, 32, 32);
    ctx.fillStyle = "#fff";
    BAYER.forEach((value, i) => {
      if (value >= level) ctx.fillRect((i % 4) * 8, Math.floor(i / 4) * 8, 8, 8);
    });
    return `url("${canvas.toDataURL()}")`;
  });
  return masks;
}

function setMask(element: HTMLElement, mask: string) {
  element.style.maskImage = mask;
  element.style.maskSize = mask ? "32px 32px" : "";
}

/** Text block flies up 115vh (1450ms) while it dissolves through the dither masks after 15%. */
function flyAway(element: HTMLElement, reduced: boolean): Effect {
  const textures = ditherMasks();
  const duration = reduced ? 180 : 1450;
  const start = performance.now();
  let frame = 0;
  const animation = element.animate(reduced ? [{ opacity: 1 }, { opacity: 0 }] : [{ translate: "0 0", opacity: 1 }, { translate: "0 -115vh", opacity: 0 }], {
    duration,
    easing: "cubic-bezier(.55,0,.8,.4)",
    fill: "forwards",
  });
  const draw = (now: number) => {
    const p = Math.min(1, (now - start) / duration);
    if (!reduced) setMask(element, textures[Math.min(16, Math.floor(Math.max(0, (p - 0.15) / 0.85) * 17))]);
    if (p < 1) frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);
  return {
    done: settle(animation),
    cancel() {
      cancelAnimationFrame(frame);
      animation.cancel();
      setMask(element, "");
    },
  };
}

/** Cards scatter upward (1100-1550ms each, random drift and spin) while dissolving quadratically. */
function scatter(elements: HTMLElement[], reduced: boolean, startDelay: number): Effect {
  const effects = elements.map((element) => {
    const textures = ditherMasks();
    const duration = reduced ? 160 : 1100 + Math.random() * 450;
    const delay = reduced ? 0 : startDelay + Math.random() * 160;
    const animation = element.animate(
      reduced
        ? [{ opacity: 1 }, { opacity: 0 }]
        : [
            { translate: "0 0", rotate: "0deg", opacity: 1 },
            { translate: `${(Math.random() - 0.5) * 60}vw -125vh`, rotate: `${(Math.random() - 0.5) * 45}deg`, opacity: 0 },
          ],
      { duration, delay, easing: "cubic-bezier(.45,0,.8,.3)", fill: "forwards" },
    );
    const start = performance.now() + delay;
    let frame = 0;
    const draw = (now: number) => {
      const p = Math.max(0, Math.min(1, (now - start) / duration));
      if (!reduced) setMask(element, textures[Math.min(16, Math.floor(p * p * 17))]);
      if (p < 1) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return { done: settle(animation), cancel: () => (cancelAnimationFrame(frame), animation.cancel(), setMask(element, "")) };
  });
  return { done: Promise.all(effects.map((e) => e.done)), cancel: () => effects.forEach((e) => e.cancel()) };
}

/** Lift the visible cards out of the clipped rail into a free layer, then fly text and cards away. */
export function departStory(viewport: HTMLElement, texts: HTMLElement[], cards: HTMLElement[], reduced: boolean): Effect {
  const rect = viewport.getBoundingClientRect();
  const layer = document.createElement("div");
  layer.style.cssText = "position:absolute;inset:0;z-index:6;pointer-events:none;overflow:visible";
  viewport.append(layer);
  const visible = cards.map((card) => ({ card, r: card.getBoundingClientRect(), opacity: card.style.opacity })).filter(({ r }) => r.right > rect.left && r.left < rect.right);
  const clones = visible.map(({ card, r }) => {
    const clone = card.cloneNode(true) as HTMLElement;
    clone.querySelectorAll("canvas").forEach((c) => c.remove());
    for (const child of clone.children) (child as HTMLElement).style.visibility = "";
    Object.assign(clone.style, { position: "absolute", left: `${r.left - rect.left}px`, top: `${r.top - rect.top}px`, width: `${r.width}px`, height: `${r.height}px`, transform: "none", opacity: "1", backdropFilter: "none", margin: "0" });
    layer.append(clone);
    card.style.opacity = "0";
    return clone;
  });
  const textEffects = texts.map((el) => flyAway(el, reduced));
  const cardEffect = scatter(clones, reduced, 300);
  return {
    done: Promise.all([...textEffects.map((e) => e.done), cardEffect.done]),
    cancel() {
      textEffects.forEach((e) => e.cancel());
      cardEffect.cancel();
      layer.remove();
      visible.forEach(({ card, opacity }) => (card.style.opacity = opacity));
    },
  };
}
