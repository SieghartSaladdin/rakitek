"use client";

import { useEffect, useRef, useState } from "react";
import { PulseButton } from "./pulse-button";
import styles from "./styles.module.css";

export interface GarcyAudioTrack {
  label: string;
  src: string;
  icon?: "speaker" | "waveform";
  loop?: boolean;
}

function ChannelIcon({ icon }: { icon: "speaker" | "waveform" }) {
  if (icon === "waveform") {
    return (
      <svg className={styles.channelIcon} width="12" height="14" viewBox="0 0 12 14" fill="none" aria-hidden="true">
        <path d="M.4 5.5v3M2.5 3v8M4.7.4v12.6M6.8 3.7v6M8.9 2v9.5M11 5v4" stroke="currentColor" strokeWidth=".8" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg className={styles.channelIcon} width="15" height="11" viewBox="0 0 15 11" fill="none" aria-hidden="true">
      <path d="M.28 3.55h2.2L5.13.88h2.44v9.2H5.13L2.48 7.43H.28zM9.4 3.5a2.8 2.8 0 0 1 0 4M11 1.8a5.2 5.2 0 0 1 0 7.4M12.6.2a7.4 7.4 0 0 1 0 10.6" stroke="currentColor" strokeWidth=".56" />
    </svg>
  );
}

/** Two-channel glass dock; each channel toggles its own audio element (one plays at a time). */
export function AudioDock({ tracks, groupLabel, playLabel, pauseLabel }: { tracks: GarcyAudioTrack[]; groupLabel: string; playLabel: string; pauseLabel: string }) {
  const refs = useRef<(HTMLAudioElement | null)[]>([]);
  const [playing, setPlaying] = useState(-1);
  useEffect(() => {
    refs.current.forEach((audio, i) => {
      if (!audio) return;
      if (i === playing) audio.play().catch(() => setPlaying(-1));
      else audio.pause();
    });
  }, [playing]);
  return (
    <div className={styles.dock} role="group" aria-label={groupLabel}>
      {tracks.slice(0, 2).map((track, i) => (
        <div className={styles.channel} key={track.src}>
          <ChannelIcon icon={track.icon ?? (i === 0 ? "speaker" : "waveform")} />
          <PulseButton
            className={`${styles.play} ${playing === i ? styles.playing : ""}`}
            aria-pressed={playing === i}
            aria-label={`${playing === i ? pauseLabel : playLabel} ${track.label}`}
            onClick={() => setPlaying((cur) => (cur === i ? -1 : i))}
          >
            {playing === i ? (
              <svg width="6" height="12" viewBox="0 0 6 12" fill="currentColor" aria-hidden="true">
                <path d="M0 0h2v12H0zM4 0h2v12H4z" />
              </svg>
            ) : (
              <svg width="11" height="12" viewBox="0 0 11 12" fill="none" aria-hidden="true">
                <path d="M.6 1.1v9.2c0 .5.5.8.9.5l8-4.6c.4-.2.4-.8 0-1L1.5.6C1.1.3.6.6.6 1.1z" stroke="currentColor" strokeWidth="1.1" />
              </svg>
            )}
          </PulseButton>
          <audio
            ref={(node) => {
              refs.current[i] = node;
            }}
            src={track.src}
            preload="none"
            loop={track.loop}
            onEnded={() => setPlaying(-1)}
          />
        </div>
      ))}
    </div>
  );
}
