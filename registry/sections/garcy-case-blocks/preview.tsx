"use client";

import { GarcyCaseBlocks } from "./component";

const img = (id: string, alt: string) => ({ kind: "image" as const, src: `https://images.unsplash.com/${id}?w=1600&q=80&auto=format&fit=crop`, alt });

export default function GarcyCaseBlocksPreview() {
  return (
    <GarcyCaseBlocks
      id="case-story"
      layout="standalone"
      ariaLabel="Project story"
      blocks={[
        {
          type: "row",
          variant: "text-left",
          blocks: [
            { type: "panel", text: "The identity began with the mark and the wordmark.\n\nWe wanted Lumen to feel contemporary, calm and premium without turning cold or clinical. The mark had to work on a small label as well as on packaging and digital channels.\n\nThe result is deliberately simple, leaving room for the rest of the identity.", heading: "START SIMPLE.\nBUILD SOMETHING LASTING." },
            { type: "wide", media: img("photo-1556228578-8c89e6adf883", "Lumen colour and visual language") },
          ],
        },
        { type: "wide", media: img("photo-1608571423902-eed4a5ad8108", "Lumen logo and wordmark") },
        { type: "paragraph", text: "Colour became one of the key tools for recognition.\n\nWe built a palette that gives Lumen its own atmosphere while staying flexible across products, formats and campaigns.\n\nWith clean typography and a restrained layout system, the identity feels calm and controlled, but never anonymous. It reads clearly at every size, from a label to a billboard.\n\nEvery element has enough character to be recognised without competing with the product on the shelf or the screen." },
        { type: "row", variant: "portraits", blocks: [{ type: "wide", media: img("photo-1620916566398-39f1143ab7be", "Lumen brand assets") }, { type: "wide", media: img("photo-1598440947619-2c35fc9aa908", "Lumen packaging") }] },
      ]}
      closing={"Lumen did not just get a new logo or packaging style.\n\nIt got a complete visual foundation that can grow with the product range."}
      returnLabel="Back to projects"
      returnHref="#work"
      facts={[["Client", "Lumen"], ["Field", "Wellness"], ["Services", "Brand identity, Logo design, Packaging design"]]}
      creditsTitle="Credits"
      credits={[["Photography", "Studio team"], ["Art direction", "Mira Lang"]]}
      showFooter={true}
    />
  );
}
