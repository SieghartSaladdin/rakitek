"use client";

import { useRef } from "react";
import { ICONS } from "./assets";
import { AudioControls } from "./AudioControls";
import { setupButtonPixels } from "./button-effects";
import { TRACKS } from "./content";
import { $, reducedMotion } from "./dom";
import { JoyLabel } from "./JoyLabel";
import { useEngine } from "./scope";
import { SiteHeader } from "./SiteHeader";
import "./defaults.css";
import "./chrome.css";

/** The copied source markup, for a host that runs its own orchestrator (the demo page). */
export { AudioControls, JoyLabel, SiteHeader };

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
  /** Render inside its own fixed `.stage` frame like the source. Set false inside the stage-shell template. */
  stage?: boolean;
  /** Mount the copied engine (`music.ts` + button pixels). The demo page sets false: the chrome is then inert until its orchestrator enables it. */
  engine?: boolean;
}

export function GarcySiteChrome({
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
  const ref = useRef<HTMLDivElement>(null);
  const on = useRef({ onMenu, onSearch, onContact, onMotionChange });
  on.current = { onMenu, onSearch, onContact, onMotionChange };
  useEngine(ref, () => {
    if (!engine) return;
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
      // The source's orchestrator enables the header keys once the studio is entered; here a key is live when it has a handler.
      for (const [key, name] of [[".profile-button", "onMenu"], [".search-shortcut", "onSearch"], [".contact", "onContact"]] as const) {
        const button = $<HTMLButtonElement>(key);
        button.disabled = !on.current[name];
        button.addEventListener("click", () => on.current[name]?.());
      }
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
  }, stage ? "self" : "parent");
  const chrome = (
    <>
      <JoyLabel ref={stage ? undefined : ref} SITE={{ since: sinceLabel }} />
      <SiteHeader id={id} experience={!engine} labels={{ logo: logo.label, logoHref: logo.href, menu: menuLabel, search: searchLabel, contact: contactLabel }} media={{ logo: logo.src, profile: ICONS.profile, command: ICONS.command, contact: ICONS.contact }} />
      <AudioControls labels={{ group: audioLabel, music: `Play ${music.title}`, podcast: `Play ${podcast.title}`, podcastTitle: podcast.title, motion: motionLabels.pause }} media={{ ...ICONS, podcast: podcast.src, music: music.src }} />
    </>
  );
  return stage ? <div ref={ref} className="stage" data-phase="next" data-rk-garcy="">{chrome}</div> : chrome;
}

export default GarcySiteChrome;
