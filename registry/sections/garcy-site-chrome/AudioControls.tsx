/** Music + podcast dock, the motion toggle and their audio elements. */
export function AudioControls({ labels, media }: { labels: Record<"group" | "music" | "podcast" | "podcastTitle" | "motion", string>; media: Record<"speaker" | "play" | "waveform" | "asterisk", string> & { podcast?: string; music?: string } }) {
  return (
    <>
      <div className="audio-controls" role="group" aria-label={labels.group} data-rk-garcy="">
        <div className="audio-channel">
          <img className="channel-icon" src={media.speaker} alt="" width={15} height={11} />
          <button className="music-toggle" type="button" aria-label={labels.music} aria-pressed="false">
            <img src={media.play} alt="" width={11} height={12} />
          </button>
        </div>
        <div className="audio-channel">
          <img className="channel-icon waveform" src={media.waveform} alt="" width={12} height={14} />
          <button
            className="podcast-toggle"
            type="button"
            aria-pressed="false"
            aria-label={labels.podcast}
            title={labels.podcastTitle}
          >
            <img src={media.play} alt="" width={11} height={12} />
          </button>
        </div>
      </div>
      <audio className="podcast-track" src={media.podcast} preload="none" data-rk-garcy="" />
      <audio className="music-track" src={media.music} preload="none" loop data-rk-garcy="" />
      <button className="sound-button motion-toggle" type="button" aria-label={labels.motion} aria-pressed="false" title={labels.motion} data-rk-garcy="">
        <img src={media.asterisk} alt="" width={11} height={12} />
      </button>
    </>
  );
}
