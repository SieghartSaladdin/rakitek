import { SOUND } from "./content";

type AudioCtor = typeof AudioContext;

/** Notification "ping" via Web Audio, aligned with each card's zoom (skips the sample's 80ms lead-in). */
export function createNotificationSound() {
  let enabled = true, audioContext: AudioContext | undefined, buffer: AudioBuffer | null = null;
  let decoding: Promise<AudioBuffer | null> | undefined, bytes: Promise<ArrayBuffer | null> | undefined;
  const load = () =>
    (bytes ??= fetch(SOUND.src)
      .then((r) => { if (!r.ok) throw new Error("Notification sound could not load"); return r.arrayBuffer(); })
      .catch((error: Error) => { console.warn(error.message); return null; }));
  async function prepare() {
    if (!audioContext) return;
    const ctx = audioContext;
    decoding ??= load().then((b) => (b ? ctx.decodeAudioData(b.slice(0)) : null)).catch(() => null);
    buffer = await decoding;
  }
  async function unlockSound() {
    if (!enabled) return;
    try {
      const Ctor: AudioCtor = window.AudioContext || (window as unknown as { webkitAudioContext: AudioCtor }).webkitAudioContext;
      audioContext ??= new Ctor();
      await audioContext.resume();
      await prepare();
    } catch {
      /* silent visual playback remains when audio is blocked */
    }
  }
  function ping() {
    if (!enabled || !buffer || audioContext?.state !== "running" || document.hidden) return;
    const source = audioContext.createBufferSource(), gain = audioContext.createGain();
    source.buffer = buffer;
    gain.gain.value = 0.7;
    source.connect(gain).connect(audioContext.destination);
    source.start(0, 0.08);
    source.onended = () => { source.disconnect(); gain.disconnect(); };
  }
  return {
    load,
    unlockSound,
    ping,
    get enabled() { return enabled; },
    set enabled(value: boolean) { enabled = value; },
  };
}
