import { $, reducedMotion, settle } from "./dom";
import { setupArrowReveals, setupButtonPixels } from "./button-effects";
import { prepareEntry, setupSpotlight } from "./atmosphere";
import { setupStudioMenu } from "./studio-menu";
import { createNotificationSound } from "./notification-sound";
import { createNotifications } from "./opening";
import { PROJECT_SLUGS, readRoute, updateRoute } from "./routes";
import { setupSceneInput } from "./scene-input";
import { createDome } from "./dome";
import { createFinal } from "./final";
import { createMomentScene } from "./moment";
import { createMusicPlayer } from "./music";
import { createProjectPages } from "./project-pages";
import { createStory } from "./story";
import { REEL } from "./content";
import { doc, scope, win } from "./scope";

const PHASE_ROUTES: Record<string, string> = { arriving: "opening", next: "moment", story: "approach", projects: "projects", final: "studio" };
const VIDEO_PAUSED_PHASES = ["loading", "entry", "starting", "next", "story", "story-transition", "projects", "projects-transition", "final", "final-transition", "case", "case-transition"];
let booted = false;

/** Scene orchestrator: loader → opening → moment → projects → story → studio, plus case studies. */
export function bootExperience() {
  if (booted) return;
  booted = true;
  const html = document.documentElement;
  html.classList.add("experience-ready");
  html.classList.remove("experience-booting");
  const reduced = reducedMotion();
  const stage = $(".stage"), opening = $(".opening"), nextScene = $(".next-scene"), storyRoot = $(".story");
  const video = $<HTMLVideoElement>(".reel"), videoReveal = $(".video-reveal"), motionButton = $(".motion-toggle");
  const openingContinue = $<HTMLButtonElement>(".opening-continue"), videoDialog = $<HTMLDialogElement>(".video-dialog");
  const sound = createNotificationSound();
  let phase = "loading", generation = 0, paused = reduced.matches, menuOpen = false, pinnedOpen = false;
  const setPhase = (value: string) => { phase = value; stage.dataset.phase = value; const route = PHASE_ROUTES[value]; if (route) updateRoute(route); };
  const unlockAudio = () => { if (!["loading", "entry", "starting"].includes(stage.dataset.phase ?? "")) sound.unlockSound(); };

  const moment = createMomentScene(nextScene, reduced);
  const music = createMusicPlayer();
  const story = createStory(reduced, (route) => { if (phase === "story") updateRoute(route); });
  const dome = createDome(reduced, openProject);
  const casePages = createProjectPages(reduced, closeProject);
  const finale = createFinal(reduced);
  const notes = createNotifications({
    reduced, phase: () => phase, clockRunning: () => !document.hidden && !menuOpen, onArrive: () => sound.ping(),
    onReady() { setPhase("ready"); openingContinue.disabled = false; input.resetIntro(); },
  });
  const studioMenu = setupStudioMenu({ onNavigate: menuNavigate, onToggle(open) { menuOpen = open; syncMotion(); } });
  setupButtonPixels(reduced);
  setupArrowReveals(reduced);
  const input = setupSceneInput({
    phase: () => phase, storyRoot, videoOpen: () => videoDialog.open, canContinueMoment: moment.canContinue, storyAtEnd: story.atEnd,
    exitIntro: () => exitIntro(), continuePortfolio, continueFinal: () => continueFinal(), returnToTestimonials, returnToPortfolioFromStory, unlockAudio,
  });

  async function exitIntro() {
    if (phase !== "ready") return;
    const run = generation;
    setPhase("exiting");
    const drops = notes.drop();
    const screenDrop = notes.track(opening.animate(reduced.matches ? [{ opacity: 1 }, { opacity: 0 }] : [{ transform: "translate3d(0,0,0)" }, { transform: "translate3d(0,105%,0)" }], {
      duration: reduced.matches ? 180 : 1100, delay: reduced.matches ? 0 : 850, easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards",
    }));
    await Promise.all([...drops, settle(screenDrop)]);
    if (generation !== run) return;
    setPhase("next");
    opening.style.visibility = "hidden";
    opening.inert = true;
    opening.setAttribute("aria-hidden", "true");
    showMoment();
    video.pause();
    moment.start();
  }
  const showMoment = () => { nextScene.inert = false; nextScene.setAttribute("aria-hidden", "false"); nextScene.focus({ preventScroll: true }); };
  const hideMoment = () => { nextScene.inert = true; nextScene.setAttribute("aria-hidden", "true"); };

  function replay(fromEntry = false) {
    generation++;
    openingContinue.disabled = true;
    moment.reset(); story.reset(); dome.reset(); finale.reset(); casePages.reset();
    notes.reset();
    pinnedOpen = false;
    opening.inert = false;
    opening.style.visibility = "";
    opening.getAnimations().forEach((a) => a.cancel());
    videoReveal.style.opacity = "1";
    videoReveal.style.background = fromEntry ? `url("${REEL.still}") var(--opening-position) center / cover` : "#000";
    opening.removeAttribute("aria-hidden");
    hideMoment();
    if (nextScene.contains(document.activeElement)) $(".logo").focus({ preventScroll: true });
    setPhase("arriving");
    video.currentTime = 0;
    const run = generation;
    let revealed = false;
    const reveal = () => {
      if (run !== generation || revealed) return;
      revealed = true;
      const fade = notes.track(videoReveal.animate([{ opacity: 1 }, { opacity: 0 }], { duration: reduced.matches ? 180 : notes.videoFade, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" }));
      fade.finished.then(() => { if (run === generation) videoReveal.style.background = "#000"; }).catch(() => {});
    };
    if (paused) reveal();
    else if (typeof video.requestVideoFrameCallback === "function") video.requestVideoFrameCallback(reveal);
    else if (video.readyState >= 2) reveal();
    else video.addEventListener("loadeddata", reveal, { once: true });
    // Keep the poster if the video stalls or fails to load.
    setTimeout(reveal, 3000);
    if (!paused && !document.hidden) video.play().catch(() => {});
    notes.begin(() => run === generation);
  }

  const { stack } = notes;
  stack.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") notes.setExpanded(true); });
  stack.addEventListener("pointerleave", () => { if (!pinnedOpen && document.activeElement !== stack) notes.setExpanded(false); });
  stack.addEventListener("focus", () => { if (stack.matches(":focus-visible")) notes.setExpanded(true); });
  stack.addEventListener("blur", () => { pinnedOpen = false; notes.setExpanded(false); });
  let stackTouch = false;
  stack.addEventListener("pointerdown", (e) => { stackTouch = e.pointerType === "touch"; });
  stack.addEventListener("click", (event) => {
    if (phase !== "ready" || !(event.target as Element).closest(".notification")) return;
    const touch = stackTouch || matchMedia("(hover: none), (max-width: 520px)").matches;
    if (touch && !pinnedOpen) {
      pinnedOpen = true;
      notes.setExpanded(true);
      stack.setAttribute("aria-label", "Messages expanded. Tap a message to continue to the next section.");
      return;
    }
    exitIntro();
  });
  stack.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); exitIntro(); }
    if (e.key === "Escape") { pinnedOpen = false; notes.setExpanded(false); }
  });

  function syncMotion() {
    const motionPaused = paused || menuOpen;
    stage.dataset.motionPaused = String(motionPaused);
    stage.dispatchEvent(new Event("motionchange"));
    motionButton.setAttribute("aria-label", paused ? "Resume motion" : "Pause motion");
    motionButton.title = paused ? "Resume motion" : "Pause motion";
    motionButton.setAttribute("aria-pressed", String(paused));
    [moment, story, dome, finale, casePages].forEach((scene) => scene.setPaused(motionPaused));
    if (motionPaused || document.hidden || VIDEO_PAUSED_PHASES.includes(stage.dataset.phase ?? "")) video.pause();
    else video.play().catch(() => {});
  }
  motionButton.addEventListener("click", () => { paused = !paused; syncMotion(); });
  reduced.addEventListener("change", () => { paused = reduced.matches; syncMotion(); });
  doc.addEventListener("visibilitychange", syncMotion);
  win.addEventListener("resize", () => { if (phase !== "exiting" && phase !== "next") notes.layout(); });
  scope.root.querySelectorAll(".logo").forEach((logo) => logo.addEventListener("click", (event) => { event.preventDefault(); replay(); }));
  syncMotion();
  setupSpotlight(stage);

  async function continuePortfolio() {
    if (phase !== "next" || !moment.canContinue()) return;
    const run = generation;
    setPhase("tornado-exit");
    nextScene.classList.add("moment-leaving");
    await moment.leave();
    if (run !== generation) return;
    hideMoment();
    setPhase("projects");
    dome.start();
  }
  function returnToMoment() {
    if (phase !== "story" && phase !== "projects") return;
    story.reset(); dome.stop(); moment.resume();
    setPhase("next");
    input.resetMoment();
    showMoment();
  }
  async function continueFinal(force = false) {
    if (phase !== "story" || (!force && !story.atEnd())) return;
    const run = generation;
    setPhase("projects-transition");
    await story.leave();
    if (run !== generation) return;
    setPhase("final");
    finale.start();
  }
  function returnToPortfolioFromStory() { if (phase !== "story") return; story.reset(); setPhase("projects"); dome.start(); }
  function returnToTestimonials() { if (phase !== "final") return; finale.reset(); setPhase("story"); story.resumeTestimonials(); input.resetForward(); }
  $(".moment-continue").addEventListener("click", continuePortfolio);
  $(".projects-back").addEventListener("click", () => { if (phase === "projects") returnToMoment(); });
  $(".projects-next").addEventListener("click", async () => {
    if (phase !== "projects") return;
    const run = generation;
    setPhase("portfolio-exit");
    await dome.leave();
    if (run !== generation) return;
    setPhase("story");
    story.start();
  });
  openingContinue.addEventListener("click", () => exitIntro());
  $(".story-continue").addEventListener("click", () => continueFinal(true));

  function openSection(route: string) {
    sound.enabled = false;
    const entry = $(".entry");
    entry.hidden = true;
    entry.inert = true;
    $(".site-header").inert = false;
    if (route === "opening") return replay();
    opening.inert = true;
    opening.style.visibility = "hidden";
    opening.setAttribute("aria-hidden", "true");
    video.pause();
    if (route === "moment") { setPhase("next"); showMoment(); moment.start(); }
    else if (["approach", "clients", "testimonials"].includes(route)) { setPhase("story"); story.start(({ approach: 0, clients: 2.28, testimonials: 3.335 } as Record<string, number>)[route]); dome.prepare(); }
    else if (route === "projects") { setPhase("projects"); dome.start(); }
    else if (route.startsWith("project/")) { setPhase("case"); updateRoute(route); casePages.start(route.slice(8)); }
    else if (route === "studio") { setPhase("final"); finale.start(); }
  }
  async function openProject(id: string, card: HTMLElement) {
    if (phase !== "projects") return;
    const slug = PROJECT_SLUGS[id];
    if (!slug) return;
    const run = generation;
    setPhase("case-transition");
    await dome.openProject(card);
    if (run !== generation) return;
    setPhase("case");
    updateRoute(`project/${slug}`, true);
    casePages.start(slug);
  }
  function closeProject() { if (phase !== "case") return; casePages.reset(); setPhase("projects"); dome.start(); }
  function menuNavigate(href: string) {
    const url = new URL(href, location.origin), route = readRoute(url.hash, url.pathname);
    if (url.origin !== location.origin || route === "loader") return false;
    generation++;
    notes.cancel();
    moment.reset(); story.reset(); dome.reset(); finale.reset(); casePages.reset();
    opening.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    hideMoment();
    const previousSound = sound.enabled;
    openSection(route);
    sound.enabled = previousSound;
    return true;
  }

  const requested = location.pathname.replace(/\/$/, "") === "/contact" ? "contact" : new URLSearchParams(location.search).get("open");
  const linkedWindow = requested === "contact" || requested === "search" ? requested : null;
  const initialRoute = linkedWindow ? "studio" : readRoute(location.hash, location.pathname);
  if (initialRoute === "loader") {
    prepareEntry({
      stage,
      soundBytes: sound.load(),
      onEnter: async (withSound) => {
        sound.enabled = withSound;
        if (withSound) music.play();
        else music.pause();
        moment.prepare();
        if (withSound) await Promise.race([sound.unlockSound(), new Promise((r) => setTimeout(r, 1500))]);
        replay(true);
      },
    });
  } else openSection(initialRoute);
  if (linkedWindow) {
    history.replaceState(history.state, "", linkedWindow === "contact" ? "?open=contact#studio" : `?open=${linkedWindow}#studio`);
    if (linkedWindow === "contact") studioMenu.openContact();
    else studioMenu.open();
    scope.root.querySelector("dialog[open]")?.addEventListener("close", () => {
      const url = new URL(location.href);
      url.searchParams.delete("open");
      history.replaceState(history.state, "", url.pathname === "/contact/" ? "/studio/" : url.pathname + url.search + url.hash);
    }, { once: true });
  }
  win.addEventListener("hashchange", () => location.reload());
  win.addEventListener("popstate", () => location.reload());
}
