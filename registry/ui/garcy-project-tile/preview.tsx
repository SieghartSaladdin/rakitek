"use client";

import { GarcyProjectTile } from "./component";

const u = (id: string) => `https://images.unsplash.com/${id}?w=900&q=75&auto=format&fit=crop`;

export default function GarcyProjectTilePreview() {
  return (
    <div style={{ position: "fixed", inset: 4, paddingTop: 120, borderRadius: 20, overflow: "hidden", background: "linear-gradient(110deg, var(--rk-surface-elevated), var(--rk-bg) 94%)" }}>
      <GarcyProjectTile
        ariaLabel="Selected projects"
        engine={true}
        projects={[
          { slug: "harbor", name: "Harbor Boat Club", services: ["Branding", "Website design", "Strategy"], cardImage: u("photo-1586023492125-27b2c045efd7"), href: "#case/harbor" },
          { slug: "fieldnote", name: "Fieldnote", services: ["Product design", "User experience"], cardImage: u("photo-1497366216548-37526070297c"), href: "#case/fieldnote" },
          { slug: "lumen", name: "Lumen Clinic", services: ["Branding", "Packaging"], cardImage: u("photo-1524758631624-e2822e304c36"), href: "#case/lumen" },
          { slug: "atlas", name: "Atlas Architects", services: ["Visual identity", "Brand guidelines"], cardImage: u("photo-1517245386807-bb43f82c33c4"), href: "#case/atlas" },
          { slug: "moss", name: "Moss & Co", services: ["Branding", "Packaging", "Strategy"], cardImage: u("photo-1493663284031-b7e3aefcae8e"), href: "#case/moss" },
          { slug: "civic", name: "Civic Lab", services: ["Naming", "Brand identity"], cardImage: u("photo-1505693416388-ac5ce068fe85"), href: "#case/civic" },
        ]}
      />
    </div>
  );
}
