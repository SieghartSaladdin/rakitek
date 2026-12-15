import type { Ref } from "react";

/** Full-screen player for client testimonial videos (opened by the engine). */
export function VideoDialog({ ref, labels }: { ref?: Ref<HTMLDialogElement>; labels: Record<"dialog" | "close" | "closeAria" | "player", string> }) {
  return (
    <dialog ref={ref} data-rk-garcy="" className="video-dialog" aria-label={labels.dialog}>
      <button className="video-close" type="button" aria-label={labels.closeAria}>
        <span aria-hidden="true">×</span> <span>{labels.close}</span>
      </button>
      <video className="testimonial-player" controls playsInline preload="none" aria-label={labels.player} />
    </dialog>
  );
}
