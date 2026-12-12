"use client";

import { ICONS } from "./assets";
import { GarcyCommandBar } from "./component";

export default function GarcyCommandBarPreview() {
  return (
    <div style={{ position: "relative", height: 240, borderRadius: 20, overflow: "hidden", background: "linear-gradient(145deg, var(--rk-surface-elevated) 4%, var(--rk-bg) 91%)" }}>
      <GarcyCommandBar onMenu={() => undefined} onSearch={() => undefined} onContact={() => undefined} menuLabel="Studio navigation" searchLabel="Open studio search" contactLabel="Contact the studio" menuImageSrc={ICONS.profile} shortcut={true} engine={true} />
    </div>
  );
}
