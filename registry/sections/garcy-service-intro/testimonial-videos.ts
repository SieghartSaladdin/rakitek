import { VIDEO_FULL as FULL, VIDEO_PORTRAIT as PORTRAIT } from "./content";

/** Full-length testimonial players and the portrait loops used on phones: filled from the testimonial data (`content.ts`). */
const narrow = () => matchMedia("(max-width: 700px)").matches;

/** The original serves a portrait master on phones; the reconstruction reuses the landscape master. */
export function testimonialVideo(id: string) {
  return FULL[id];
}

export function setupTestimonialLoops(root: ParentNode = document) {
  if (!narrow()) return;
  root.querySelectorAll<HTMLVideoElement>(".video-testimonial video[data-person]").forEach((video) => {
    const id = video.dataset.person;
    if (!id || !PORTRAIT[id]) return;
    video.poster = PORTRAIT[id].poster;
    video.src = PORTRAIT[id].loop;
  });
}
