"use client";

import { useRef, type RefObject } from "react";
import { ICONS } from "./assets";
import { setupButtonPixels } from "./button-effects";
import { TRACKS } from "./content";
import { $, reducedMotion } from "./dom";
import { scope, useEngine } from "./scope";
import "./defaults.css";
import "./chrome.css";

export interface GarcySiteChromeProps {
  id?: string;
  logo?: { src: string; label: string; href: string };
  /** Header keys: studio navigation, Ctrl/Command K search, contact. Enabled when their handler is set. */
  onMenu?: () => void;
  onSearch?: () => void;
  onContact?: () => void;
  menuLabel?: string;
  searchLabel?: string;
  contactLabel?: string;
  /** Music loop and podcast in the audio dock (the dock shows without them, like the source). */
  music?: { src?: string; title: string };
  podcast?: { src?: string; title: string };
  audioLabel?: string;
  sinceLabel?: string;
  motionLabels?: { pause: string; resume: string };
  onMotionChange?: (paused: boolean) => void;
  /** Render inside its own fixed `.stage` frame like the source. Set false inside the stage-shell template or the demo page. */
  stage?: boolean;
  /** Mount the copied engine (`music.ts` + button pixels). The demo page sets false: the chrome is then inert until its orchestrator enables it. */
  engine?: boolean;
}

function GarcySiteChromeMarkup({
  id,
  logo = { src: ICONS.logo, label: "varsa studio, replay intro", href: "#" },
  onMenu,
  onSearch,
  onContact,
  menuLabel = "Studio navigation",
  searchLabel = "Open studio search",
  contactLabel = "Contact the studio",
  music = { title: "the studio soundtrack" },
  podcast = { title: "the studio podcast" },
  audioLabel = "Audio controls",
  sinceLabel = "Joy through design since 2008",
  motionLabels = { pause: "Pause motion", resume: "Resume motion" },
  onMotionChange,
  stage = true,
  engine = true,
}: GarcySiteChromeProps) {
  const ref = useRef<HTMLElement>(null);
  const on = useRef({ onMenu, onSearch, onContact, onMotionChange });
  on.current = { onMenu, onSearch, onContact, onMotionChange };

  useEngine(ref, (root) => {
    if (!engine) return;
    // Header, dock and audio elements are siblings, so the engine looks one level up without its own stage.
    if (!root.matches(".stage")) scope.root = root.parentElement ?? root;
    Object.assign(TRACKS, { music: music.title, podcast: podcast.title });
    let cancelled = false;
    import("./music").then(({ createMusicPlayer }) => {
      if (cancelled) return;
      createMusicPlayer();
      setupButtonPixels(reducedMotion());
      // The source's search menu shows the platform shortcut; its orchestrator flips the motion toggle.
      const apple = /Mac|iPhone|iPad|iPod/i.test(navigator.platform);
      $(".shortcut-command").hidden = !apple;
      $(".shortcut-control").hidden = apple;
      $(".profile-button").addEventListener("click", () => on.current.onMenu?.());
      $(".search-shortcut").addEventListener("click", () => on.current.onSearch?.());
      $(".contact").addEventListener("click", () => on.current.onContact?.());
      const toggle = $(".motion-toggle");
      toggle.addEventListener("click", () => {
        const paused = toggle.getAttribute("aria-pressed") !== "true";
        toggle.setAttribute("aria-pressed", String(paused));
        toggle.setAttribute("aria-label", paused ? motionLabels.resume : motionLabels.pause);
        toggle.title = paused ? motionLabels.resume : motionLabels.pause;
        on.current.onMotionChange?.(paused);
      });
    });
    return () => { cancelled = true; };
  });

  const experience = !engine;
  const chrome = (
    <>
      <p className="joy-label">{sinceLabel}</p>
      <header ref={stage ? undefined : ref} id={id} className="site-header" inert={experience || undefined}>
        <a className="logo" href={logo.href} aria-label={logo.label}>
          <img src={logo.src} alt={logo.label} width={89} height={15} />
        </a>
        <div className="header-actions">
          <button className="profile-button" type="button" disabled={experience || !onMenu} aria-label={menuLabel}>
            <img src={ICONS.profile} alt="" width={44} height={45} />
          </button>
          <button className="search-shortcut" type="button" disabled={experience || !onSearch} aria-label={searchLabel}>
            <span className="shortcut-label">
              <img className="shortcut-command" src={ICONS.command} alt="" width={11} height={11} />
              <span className="shortcut-control" hidden>ctrl</span>
              <span>K</span>
            </span>
          </button>
          <button className="contact" type="button" disabled={experience || !onContact} aria-label={contactLabel}>
            <img src={ICONS.contact} alt="" width={46} height={46} />
          </button>
        </div>
      </header>
      <div className="audio-controls" role="group" aria-label={audioLabel}>
        <div className="audio-channel">
          <img className="channel-icon" src={ICONS.speaker} alt="" width={15} height={11} />
          <button className="music-toggle" type="button" aria-label={`Play ${music.title}`} aria-pressed="false">
            <img src={ICONS.play} alt="" width={11} height={12} />
          </button>
        </div>
        <div className="audio-channel">
          <img className="channel-icon waveform" src={ICONS.waveform} alt="" width={12} height={14} />
          <button className="podcast-toggle" type="button" aria-pressed="false" aria-label={`Play ${podcast.title}`} title={podcast.title}>
            <img src={ICONS.play} alt="" width={11} height={12} />
          </button>
        </div>
      </div>
      <audio className="podcast-track" src={podcast.src} preload="none" />
      <audio className="music-track" src={music.src} preload="none" loop />
      <button className="sound-button motion-toggle" type="button" aria-label={motionLabels.pause} aria-pressed="false" title={motionLabels.pause}>
        <img src={ICONS.asterisk} alt="" width={11} height={12} />
      </button>
    </>
  );
  if (!stage) return chrome;
  return (
    <div ref={ref as RefObject<HTMLDivElement>} className="stage" data-phase="next">
      {chrome}
    </div>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcySiteChrome(props: GarcySiteChromeProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcySiteChromeMarkup {...props} />
    </div>
  );
}

export default GarcySiteChrome;
