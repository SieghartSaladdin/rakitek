const settle = (a: Animation) => a.finished.then(() => undefined, () => undefined);
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fast launch, then a damped bounce with zero velocity at each turn. */
export function arrive(card: HTMLElement | null | undefined) {
  if (!card || reduced()) return;
  card.animate(
    [
      { transform: "translate3d(0,0,0) scale(.015)", offset: 0, easing: "cubic-bezier(.16,1,.3,1)" },
      { transform: "translate3d(0,0,0) scale(1.10)", offset: 0.3, easing: "cubic-bezier(.45,0,.55,1)" },
      { transform: "translate3d(0,0,0) scale(.97)", offset: 0.61, easing: "cubic-bezier(.45,0,.55,1)" },
      { transform: "translate3d(0,0,0) scale(1.012)", offset: 0.83, easing: "cubic-bezier(.45,0,.55,1)" },
      { transform: "translate3d(0,0,0) scale(1)", offset: 1 },
    ],
    { duration: 560 },
  );
}

/** Cards tip, then fall off-screen with a stagger. Resolves when all are gone. */
export function drop(cards: (HTMLElement | null)[]) {
  const distance = innerHeight + 250;
  const rotations = [-13, 9, -7, 15];
  return Promise.all(
    cards
      .filter((c): c is HTMLElement => Boolean(c))
      .reverse()
      .map((card, index) => {
        const start = getComputedStyle(card).transform;
        const r = rotations[index % rotations.length];
        card.style.transition = "none";
        const frames = reduced()
          ? [{ opacity: 1 }, { opacity: 0 }]
          : [
              { transform: start, offset: 0 },
              { transform: `${start} translate3d(${r * 0.2}px,-22px,0) rotate(${r * -0.12}deg)`, offset: 0.17 },
              { transform: `${start} translate3d(${r * 7}px,${distance}px,0) rotate(${r}deg)`, offset: 1 },
            ];
        return settle(
          card.animate(frames, { duration: reduced() ? 180 : 1000, delay: reduced() ? 0 : index * 100, easing: "cubic-bezier(.55,0,.9,.45)", fill: "forwards" }),
        );
      }),
  );
}

/** The whole opening screen drops below the stage once the cards have started falling. */
export function dropScreen(root: HTMLElement) {
  const r = reduced();
  return settle(
    root.animate(r ? [{ opacity: 1 }, { opacity: 0 }] : [{ transform: "translate3d(0,0,0)" }, { transform: "translate3d(0,105%,0)" }], {
      duration: r ? 180 : 1100,
      delay: r ? 0 : 850,
      easing: "cubic-bezier(.76,0,.24,1)",
      fill: "forwards",
    }),
  );
}

/** Fade the reveal layer off the reel once the video shows its first frame (3s fallback keeps the poster). */
export function revealReel(layer: HTMLElement, video: HTMLVideoElement | null, duration = 1400) {
  let done = false;
  let animation: Animation | undefined;
  const reveal = () => {
    if (done) return;
    done = true;
    animation = layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: reduced() ? 180 : duration, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" });
  };
  const timer = window.setTimeout(reveal, 3000);
  const poster = video?.getAttribute("poster");
  if (reduced() || !video) reveal();
  else if (!video.getAttribute("src")) {
    // No reel: the poster is the first frame.
    if (!poster) reveal();
    else {
      const still = new Image();
      still.src = poster;
      still.decode().then(reveal, reveal);
    }
  }
  else if (typeof video.requestVideoFrameCallback === "function") video.requestVideoFrameCallback(reveal);
  else if (video.readyState >= 2) reveal();
  else video.addEventListener("loadeddata", reveal, { once: true });
  return () => {
    done = true;
    window.clearTimeout(timer);
    video?.removeEventListener("loadeddata", reveal);
    animation?.cancel();
  };
}

/**
 * Delivery clock: advances only while the page is visible and `running()` is true (capped at
 * 100ms per frame), calls `deliver(n)` at first + n * between, and `ready()` after the last card settles.
 */
export function deliveryClock(count: number, first: number, between: number, settleMs: number, running: () => boolean, deliver: (n: number) => void, ready: () => void) {
  let elapsed = 0;
  let delivered = 0;
  let last = performance.now();
  let frame = 0;
  const readyAt = first + (count - 1) * between + settleMs;
  const tick = (now: number) => {
    if (!document.hidden && running()) elapsed += Math.min(now - last, 100);
    last = now;
    if (delivered < count && elapsed >= first + delivered * between) deliver(++delivered);
    if (delivered === count && elapsed >= readyAt) return ready();
    frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}
