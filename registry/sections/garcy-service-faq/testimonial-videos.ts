import { VIDEO_FULL, VIDEO_PORTRAIT } from "./content";
import { scope } from "./scope";

// Same exports as the source's testimonial-videos.ts, which only maps its own video files by person id;
// here the files come from the testimonial data instead.
const narrow = () => matchMedia("(max-width: 700px)").matches;

export function testimonialVideo(id: string) {
  return VIDEO_FULL[id];
}

export function setupTestimonialLoops(root: ParentNode = scope.root) {
  if (!narrow()) return;
  root.querySelectorAll<HTMLVideoElement>(".video-testimonial video[data-person]").forEach((video) => {
    const portrait = VIDEO_PORTRAIT[video.dataset.person ?? ""];
    if (!portrait) return;
    video.poster = portrait.poster;
    video.src = portrait.loop;
  });
}
