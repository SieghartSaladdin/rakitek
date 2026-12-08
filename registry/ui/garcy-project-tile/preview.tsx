"use client";

import { GarcyProjectTile } from "./component";

export default function GarcyProjectTilePreview() {
  return (
    <div style={{ display: "flex", gap: 4, justifyContent: "center" }}>
      <GarcyProjectTile
        variant="rail"
        name="Harbor Rowing Club"
        services={["Branding", "Website design", "Strategy"]}
        imageSrc="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80&auto=format&fit=crop"
        imageAlt="Harbor Rowing Club brand identity on a desk"
        href="#harbor-rowing-club"
        width="calc(0.3 * (96vw - 8px))"
        headingLevel="h2"
        scale={1}
        className=""
      />
    </div>
  );
}
