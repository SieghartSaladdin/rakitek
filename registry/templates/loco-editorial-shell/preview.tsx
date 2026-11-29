"use client";

import { LocoEditorialShell } from "./component";
import styles from "./styles.module.css";

function SlotStub({ label }: { label: string }) {
  return <div className={styles.placeholder}>{label}</div>;
}

export default function LocoEditorialShellPreview() {
  return (
    <LocoEditorialShell
      id="preview-editorial-shell"
      header={<SlotStub label="Header slot (fixed, scroll-aware blend mode)" />}
      hero={<SlotStub label="Hero stage slot (full-bleed viewport media)" />}
      footer={<SlotStub label="Editorial footer slot" />}
      skipLinkLabel="Skip to main content"
      mainId="main"
    >
      <SlotStub label="Spotlight section" />
      <SlotStub label="Featured index section" />
      <SlotStub label="Team manifesto section" />
      <SlotStub label="Extras directory section" />
    </LocoEditorialShell>
  );
}
