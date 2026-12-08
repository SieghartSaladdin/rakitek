"use client";

import { GarcyCommandBar } from "./component";

export default function GarcyCommandBarPreview() {
  return (
    <div style={{ display: "flex", justifyContent: "flex-end", padding: 48, borderRadius: 20, background: "linear-gradient(145deg, var(--rk-surface-elevated) 4%, var(--rk-bg) 91%)" }}>
      <GarcyCommandBar
        groupLabel="Quick actions"
        menuLabel="Open studio navigation"
        searchLabel="Open search"
        contactLabel="Contact the studio"
        onMenu={() => undefined}
        onSearch={() => undefined}
        contactHref="#contact"
        menuHref="#menu"
        showMenuKey={true}
        showSearchKey={true}
        showContactKey={true}
        enableShortcut={true}
        shortcutKey="K"
        ctrlLabel="ctrl"
        className=""
      />
    </div>
  );
}
