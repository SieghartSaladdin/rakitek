import { ICONS } from "./assets";
import { TRACKS } from "./content";
import { $ } from "./dom";

const icon = (playing: boolean) => (playing ? ICONS.pause : ICONS.play);

/** Starfall music loop + studio podcast; only one plays at a time. */
export function createMusicPlayer() {
  const audio = $<HTMLAudioElement>(".music-track");
  const button = $<HTMLButtonElement>(".music-toggle");
  const podcast = $<HTMLAudioElement>(".podcast-track");
  const podcastButton = $<HTMLButtonElement>(".podcast-toggle");
  function syncPodcast() {
    const playing = !podcast.paused && !podcast.ended;
    podcastButton.setAttribute("aria-label", playing ? `Pause ${TRACKS.podcast}` : `Play ${TRACKS.podcast}`);
    podcastButton.setAttribute("aria-pressed", String(playing));
    $<HTMLImageElement>("img", podcastButton).src = icon(playing);
    podcastButton.classList.toggle("playing", playing);
  }
  podcastButton.addEventListener("click", async () => {
    if (!podcast.paused) return podcast.pause();
    audio.pause();
    try { await podcast.play(); } catch { /* keep the control available for retry */ }
    syncPodcast();
  });
  podcast.addEventListener("play", () => { audio.pause(); syncPodcast(); });
  podcast.addEventListener("pause", syncPodcast);
  podcast.addEventListener("ended", syncPodcast);
  podcast.addEventListener("error", () => podcastButton.setAttribute("aria-label", "Podcast could not load. Try again"));
  audio.addEventListener("play", () => podcast.pause());
  syncPodcast();
  audio.volume = 0.24;
  function sync() {
    const playing = !audio.paused;
    button.setAttribute("aria-label", playing ? `Pause ${TRACKS.music}` : `Play ${TRACKS.music}`);
    button.setAttribute("aria-pressed", String(playing));
    $<HTMLImageElement>("img", button).src = icon(playing);
    button.classList.toggle("playing", playing);
  }
  async function play() {
    try { await audio.play(); } catch { /* blocked autoplay keeps the control available */ }
    sync();
  }
  button.addEventListener("click", () => (audio.paused ? play() : audio.pause()));
  audio.addEventListener("play", sync);
  audio.addEventListener("pause", sync);
  audio.addEventListener("error", () => button.setAttribute("aria-label", "Music could not load. Try again"));
  sync();
  return { play, pause: () => audio.pause() };
}
