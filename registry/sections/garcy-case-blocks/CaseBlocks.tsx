import type { CaseBlock } from "./types";
import { CaseMedia } from "./CaseMedia";

function Block({ block }: { block: CaseBlock }) {
  switch (block.type) {
    case "row":
      return (
        <div className={`case-row ${block.variant}`}>
          {block.blocks.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </div>
      );
    case "wide":
      return (
        <figure className="case-block case-wide">
          <CaseMedia media={block.media} />
        </figure>
      );
    case "panel":
      return (
        <div className={`case-block case-panel${block.light ? " case-panel-light" : ""}`}>
          <p>{block.text}</p>
          {block.heading && <h2>{block.heading}</h2>}
        </div>
      );
    case "paragraph":
      return (
        <section className="case-block case-paragraph">
          <p>{block.text}</p>
        </section>
      );
  }
}

export function CaseBlocks({ blocks }: { blocks: CaseBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </>
  );
}
