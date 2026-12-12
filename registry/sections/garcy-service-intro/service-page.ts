import { CLIENT_LOGOS, LOGO_SRC } from "./content";
import { $, $$, reducedMotion } from "./dom";
import { setupButtonPixels } from "./button-effects";
import { draggableStrip, pixelCard } from "./card-effects";
import { pixelLogoSwap, setupPixelPlay } from "./pixel-text";
import { scope } from "./scope";
import { setupTestimonialLoops, testimonialVideo } from "./testimonial-videos";

let booted = false;

/** Service landing pages: pixel reveals on scroll, rotating client logos, inertial project cards, testimonial player. */
export function bootServicePage() {
  if (booted) return;
  booted = true;
  const reduced = reducedMotion();
  if (!reduced.matches) scope.root.classList.add("service-motion");
  setupButtonPixels(reduced);
  $$(".video-play").forEach((b) => setupPixelPlay(b, reduced));
  $$(".service-projects,.service-testimonials").forEach(draggableStrip);
  // Resolve visible blocks with the same timing as case-study blocks.
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target as HTMLElement;
      observer.unobserve(el);
      if (reduced.matches) { el.classList.add("service-ready"); continue; }
      const fx = pixelCard(el);
      fx.prepare().then(() => {
        fx.set(0);
        el.classList.add("service-ready");
        el.animate([{ transform: "translateY(100px)", opacity: 0.3 }, { transform: "translateY(0)", opacity: 1 }], { duration: 1100, easing: "cubic-bezier(.16,1,.3,1)" });
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1400);
          fx.set(p);
          if (p < 1) requestAnimationFrame(tick);
          else el.querySelector(".card-pixels")?.remove();
        };
        requestAnimationFrame(tick);
      });
    }
  }, { threshold: 0.12 });
  document.fonts.ready.then(() => $$(".service-reveal").forEach((el) => observer.observe(el)));
  rotateLogos(reduced);
  $$(".service-project").forEach((card) => inertialCard(card, reduced));
  setupTestimonialLoops();
  if (scope.root.querySelector(".video-dialog")) setupVideos(reduced);
}

function rotateLogos(reduced: MediaQueryList) {
  const wall = scope.root.querySelector<HTMLElement>(".service-logos");
  if (!wall) return;
  const slots = $$(".logo-slot", wall);
  let lastSlot: HTMLElement | undefined;
  const cycle = (): void => {
    setTimeout(async () => {
      const r = wall.getBoundingClientRect();
      if (!reduced.matches && !document.hidden && r.bottom > 0 && r.top < innerHeight) {
        const visible = slots.filter((s) => s !== lastSlot && getComputedStyle(s).display !== "none");
        const slot = visible[Math.floor(Math.random() * visible.length)];
        const names = CLIENT_LOGOS.filter((n) => !slots.some((s) => s.dataset.logo === n));
        if (slot && names.length) {
          const name = names[Math.floor(Math.random() * names.length)], img = new Image();
          img.src = LOGO_SRC[name];
          img.alt = name;
          try {
            await img.decode();
            lastSlot = slot;
            slot.dataset.logo = name;
            const previous = slot.firstElementChild as HTMLElement;
            slot.append(img);
            pixelLogoSwap(slot, previous, img, () => reduced.matches || document.hidden, () => {});
          } catch { /* skip undecodable logo */ }
        }
      }
      cycle();
    }, 1200 + Math.random() * 1000);
  };
  cycle();
}

/** Pointer velocity nudges the card, then a damped spring returns it. */
function inertialCard(card: HTMLElement, reduced: MediaQueryList) {
  const img = $("img", card);
  let x = 0, y = 0, vx = 0, vy = 0, lastX = 0, lastY = 0, frame = 0, previous = 0;
  function tick(now: number) {
    const dt = Math.min(2, (now - (previous || now)) / 16.67) || 1;
    previous = now;
    vx = (vx - x * 0.035 * dt) * Math.pow(0.84, dt);
    vy = (vy - y * 0.035 * dt) * Math.pow(0.84, dt);
    x += vx * dt;
    y += vy * dt;
    card.style.translate = `${x}px ${y}px`;
    card.style.rotate = `${x * 0.12}deg`;
    img.style.transform = "scale(1.04)";
    if (Math.abs(x) + Math.abs(y) + Math.abs(vx) + Math.abs(vy) > 0.05) frame = requestAnimationFrame(tick);
    else {
      frame = 0;
      previous = 0;
      img.style.transform = card.style.translate = card.style.rotate = "";
    }
  }
  card.addEventListener("pointerenter", (e) => { lastX = e.clientX; lastY = e.clientY; });
  card.addEventListener("pointermove", (e) => {
    if (reduced.matches || e.pointerType === "touch" || e.buttons) return;
    vx += Math.max(-5, Math.min(5, (e.clientX - lastX) * 0.12));
    vy += Math.max(-5, Math.min(5, (e.clientY - lastY) * 0.12));
    lastX = e.clientX;
    lastY = e.clientY;
    if (!frame) frame = requestAnimationFrame(tick);
  });
}

function setupVideos(reduced: MediaQueryList) {
  const loops = $$<HTMLVideoElement>(".video-testimonial video");
  const io = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      const v = target as HTMLVideoElement;
      if (isIntersecting && !reduced.matches) v.play().catch(() => {});
      else v.pause();
    }
  }, { threshold: 0.2 });
  loops.forEach((v) => io.observe(v));
  const dialog = $<HTMLDialogElement>(".video-dialog"), player = $<HTMLVideoElement>("video", dialog);
  let trigger: HTMLElement | undefined;
  $$("[data-testimonial]").forEach((button) => button.addEventListener("click", () => {
    trigger = button;
    loops.forEach((v) => v.pause());
    player.src = testimonialVideo(button.dataset.testimonial ?? "");
    player.setAttribute("aria-label", `${button.dataset.person} testimonial`);
    document.documentElement.style.overflow = "hidden";
    dialog.showModal();
    player.play().catch(() => {});
  }));
  $(".video-close", dialog).addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    document.documentElement.style.overflow = "";
    player.pause();
    player.removeAttribute("src");
    player.load();
    trigger?.focus();
    loops.forEach((v) => {
      const r = v.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight && !reduced.matches) v.play().catch(() => {});
    });
  });
}
