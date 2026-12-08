"use client";

import { useState } from "react";
import { GarcyCommandPalette } from "./component";

const PAGES = [
  { title: "Intro", type: "Page", href: "#intro" },
  { title: "Moments", type: "Page", href: "#moments" },
  { title: "Our work", type: "Page", href: "#work" },
  { title: "The difference", type: "Page", href: "#approach" },
  { title: "The studio", type: "Page", href: "#studio" },
  { title: "Let’s talk", type: "Window", href: "#contact" },
];

const INDEX = [
  { title: "Harbor Rowing Club", type: "Project", href: "#harbor", description: "Branding, website design" },
  { title: "Fieldnote", type: "Project", href: "#fieldnote", description: "Product design, user experience" },
  { title: "Brand identity & packaging", type: "Service", href: "#branding" },
  { title: "Website design", type: "Service", href: "#websites" },
];

export default function GarcyCommandPalettePreview() {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "linear-gradient(145deg, var(--rk-surface-elevated) 4%, var(--rk-bg) 91%)" }}>
      <button type="button" onClick={() => setOpen(true)} style={{ font: "500 11px var(--rk-font-body)", color: "var(--rk-fg)", background: "transparent", border: "1px solid var(--rk-border)", borderRadius: 999, padding: "10px 16px" }}>
        Open search (ctrl K)
      </button>
      <GarcyCommandPalette
        open={open}
        onClose={() => setOpen(false)}
        defaultItems={PAGES}
        searchableItems={INDEX}
        filters={[
          { label: "Our work", type: "Project" },
          { label: "Services", type: "Service" },
        ]}
        placeholder="Studio search"
        searchLabel="Studio search"
        dialogLabel="Studio search and navigation"
        filtersLabel="Search filters"
        resultsLabel="Suggestions"
        noResultsLabel="No matches. Try another word or filter."
        closeLabel="Close studio search"
        escLabel="esc"
        enterLabel="Enter"
        brandLabel="northwind*studio"
        onSelect={() => undefined}
        showFloppy={true}
        floppy={{ tone: "ink", labelTitle: "northwind*studio", editionLines: ["JOY THROUGH DESIGN", "STUDIO ARCHIVE / 01"], serial: "NW-2026", emboss: "n*" }}
        floppyHint="more discs coming soon"
        floppySubHint="Drag to rotate"
        typePlaceholder={true}
      />
    </div>
  );
}
