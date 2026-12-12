import { MESSAGES, PORTRAIT_SRCS } from "./content";
import { $, settle, type Motion } from "./dom";

const TIMING = { firstMessage: 1000, betweenMessages: 1900, settle: 600, arrival: 560, videoFade: 1400, dropStagger: 100, dropDuration: 1000 };
const PORTRAITS = Array.from({ length: 16 }, (_, i) => {
  // Keep decoded portrait elements alive from boot and insert those same elements.
  const image = new Image();
  image.alt = "";
  image.width = 192;
  image.height = 192;
  image.fetchPriority = "high";
  image.loading = "eager";
  image.src = PORTRAIT_SRCS[i];
  return image;
});
const portraitsReady = Promise.allSettled(PORTRAITS.map((image) => image.decode()));

/** Each portrait row is a balanced set; shuffle within one random row. */
function choosePortraits() {
  const row = Math.floor(Math.random() * 4);
  const faces = PORTRAITS.slice(row * 4, row * 4 + 4);
  for (let i = faces.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [faces[i], faces[j]] = [faces[j], faces[i]];
  }
  return faces.slice(0, MESSAGES.length);
}

function notificationCard(message: { sender: string; text: string }, face: HTMLImageElement) {
  const card = document.createElement("li");
  card.className = "notification";
  card.innerHTML = '<div class="notification-glass"><div class="notification-content"><div class="portrait" aria-hidden="true"></div><div class="notification-copy"><div class="notification-meta"><span class="sender"></span><span class="timestamp">now</span></div><p class="message"></p></div></div></div>';
  $(".portrait", card).append(face);
  $(".sender", card).textContent = message.sender;
  $(".message", card).textContent = message.text;
  return card;
}

type Host = {
  reduced: Motion;
  phase: () => string;
  /** Delivery clock only advances while the page is visible and no menu is open. */
  clockRunning: () => boolean;
  onArrive: () => void;
  onReady: () => void;
};

/** Notification stack over the reel: delivery timing, fan/stack layout, and the drop-away exit. */
export function createNotifications(host: Host) {
  const stack = $(".notifications"), list = $(".notification-list"), live = $(".announcements");
  let cards: HTMLElement[] = [], expanded = false, faces = choosePortraits();
  let elapsed = 0, tickAt = 0, deliveryFrame = 0, animations: Animation[] = [];
  function layout() {
    const height = stack.offsetHeight, gap = parseFloat(getComputedStyle(stack).getPropertyValue("--card-gap"));
    stack.style.setProperty("--fan-reach", `${((cards.length - 1) * (height + gap)) / 2}px`);
    cards.forEach((card, index) => {
      const depth = cards.length - 1 - index;
      const y = expanded ? (depth - (cards.length - 1) / 2) * (height + gap) : depth * 13.5;
      const scale = expanded ? 1 : 1 - Math.min(depth, 3) * 0.055;
      card.dataset.depth = String(depth);
      card.style.zIndex = String(10 - depth);
      card.style.transform = `translate3d(0, ${y}px, 0) scale(${scale})`;
    });
  }
  function setExpanded(value: boolean) {
    if (host.phase() !== "ready") return;
    expanded = value;
    stack.dataset.expanded = String(value);
    stack.setAttribute("aria-expanded", String(value));
    layout();
  }
  function deliver() {
    const message = MESSAGES[cards.length];
    const card = notificationCard(message, faces[cards.length]);
    list.append(card);
    cards.push(card);
    layout();
    if (!host.reduced.matches) {
      animations.push(card.animate([
        // Fast launch, then a damped bounce with zero velocity at each turn.
        { transform: "translate3d(0,0,0) scale(.015)", offset: 0, easing: "cubic-bezier(.16,1,.3,1)" },
        { transform: "translate3d(0,0,0) scale(1.10)", offset: 0.3, easing: "cubic-bezier(.45,0,.55,1)" },
        { transform: "translate3d(0,0,0) scale(.97)", offset: 0.61, easing: "cubic-bezier(.45,0,.55,1)" },
        { transform: "translate3d(0,0,0) scale(1.012)", offset: 0.83, easing: "cubic-bezier(.45,0,.55,1)" },
        { transform: "translate3d(0,0,0) scale(1)", offset: 1 },
      ], { duration: TIMING.arrival }));
    }
    live.textContent = `${message.sender}: ${message.text}`;
    host.onArrive();
  }
  function tick(now: number) {
    if (host.clockRunning()) elapsed += Math.min(now - tickAt, 100);
    tickAt = now;
    if (host.phase() !== "arriving") return;
    if (cards.length < MESSAGES.length && elapsed >= TIMING.firstMessage + cards.length * TIMING.betweenMessages) deliver();
    const readyAt = TIMING.firstMessage + (MESSAGES.length - 1) * TIMING.betweenMessages + TIMING.settle;
    if (cards.length === MESSAGES.length && elapsed >= readyAt) {
      stack.dataset.ready = "true";
      stack.setAttribute("aria-disabled", "false");
      stack.setAttribute("aria-label", "Continue to next section. Hover or focus to expand notifications.");
      host.onReady();
      if (document.activeElement === stack) setExpanded(true);
      return;
    }
    deliveryFrame = requestAnimationFrame(tick);
  }
  /** Start delivering (after portraits decode). `isCurrent` guards against a newer replay. */
  function begin(isCurrent: () => boolean) {
    elapsed = 0;
    tickAt = performance.now();
    portraitsReady.then(() => {
      if (!isCurrent() || host.phase() !== "arriving") return;
      tickAt = performance.now();
      deliveryFrame = requestAnimationFrame(tick);
    });
  }
  function reset() {
    faces = choosePortraits();
    cancelAnimationFrame(deliveryFrame);
    animations.forEach((a) => a.cancel());
    animations = [];
    cards = [];
    list.replaceChildren();
    live.textContent = "";
    expanded = false;
    stack.dataset.ready = "false";
    stack.dataset.expanded = "false";
    stack.setAttribute("aria-expanded", "false");
    stack.setAttribute("aria-disabled", "true");
    stack.setAttribute("aria-label", "Notifications arriving");
    stack.tabIndex = 0;
  }
  /** Cards tip, then fall off-screen with a stagger. */
  function drop() {
    stack.setAttribute("aria-disabled", "true");
    stack.tabIndex = -1;
    const distance = innerHeight + 250, reduced = host.reduced.matches;
    return cards.slice().reverse().map((card, index) => {
      const start = getComputedStyle(card).transform, rotation = [-13, 9, -7, 15][index];
      card.style.transition = "none";
      const animation = card.animate(reduced ? [{ opacity: 1 }, { opacity: 0 }] : [
        { transform: start, offset: 0 },
        { transform: `${start} translate3d(${rotation * 0.2}px,-22px,0) rotate(${rotation * -0.12}deg)`, offset: 0.17 },
        { transform: `${start} translate3d(${rotation * 7}px,${distance}px,0) rotate(${rotation}deg)`, offset: 1 },
      ], { duration: reduced ? 180 : TIMING.dropDuration, delay: reduced ? 0 : index * TIMING.dropStagger, easing: "cubic-bezier(.55,0,.9,.45)", fill: "forwards" });
      animations.push(animation);
      return settle(animation);
    });
  }
  const track = (animation: Animation) => { animations.push(animation); return animation; };
  return { stack, layout, setExpanded, isExpanded: () => expanded, begin, reset, drop, track, videoFade: TIMING.videoFade, cancel: () => cancelAnimationFrame(deliveryFrame) };
}
