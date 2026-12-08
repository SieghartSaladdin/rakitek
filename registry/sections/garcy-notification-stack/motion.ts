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
