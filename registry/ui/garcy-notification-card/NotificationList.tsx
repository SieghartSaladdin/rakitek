import type { Ref } from "react";

/** The notification stack subtree of the source's OpeningScene. */
export function NotificationList({ ref, labels }: { ref?: Ref<HTMLDivElement>; labels: Record<"stack" | "list", string> }) {
  return (
      <div
        ref={ref}
        data-rk-garcy=""
        className="notifications"
        role="button"
        tabIndex={0}
        aria-label={labels.stack}
        aria-expanded="false"
        aria-controls="notification-list"
        aria-disabled="true"
      >
        <ol id="notification-list" className="notification-list" aria-label={labels.list} />
      </div>
  );
}
