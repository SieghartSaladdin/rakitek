"use client";

import { GarcySiteChrome } from "./component";

export default function GarcySiteChromePreview() {
  return (
    <GarcySiteChrome
      id="site-chrome"
      layout="standalone"
      logoLabel="northwind*studio"
      logoHref="#top"
      logoAriaLabel="Northwind Studio, replay intro"
      commandBar={{ groupLabel: "Quick actions", menuLabel: "Open studio navigation", searchLabel: "Open studio search", contactLabel: "Contact the studio", onSearch: () => undefined, contactHref: "#contact" }}
      showCommandBar={true}
      tracks={[
        { label: "ambient score", src: "https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3", icon: "speaker", loop: true },
        { label: "studio podcast", src: "https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3", icon: "waveform" },
      ]}
      showAudioDock={true}
      audioGroupLabel="Audio controls"
      playLabel="Play"
      pauseLabel="Pause"
      sinceLabel="Joy through design since 2008"
      showSinceLabel={true}
      showMotionToggle={true}
      motionPauseLabel="Pause motion"
      motionPlayLabel="Resume motion"
      onMotionChange={() => undefined}
    />
  );
}
