"use client";

import { GarcyProjectDome } from "./component";

const img = (id: string) => `https://images.unsplash.com/${id}?w=900&q=75&auto=format&fit=crop`;

export default function GarcyProjectDomePreview() {
  return (
    <GarcyProjectDome
      id="work"
      layout="standalone"
      title="Selected projects"
      helpText="Drag or scroll in any direction to explore the gallery. Arrow keys move it, Home resets the view."
      navLabel="Project gallery navigation"
      viewLabel="View"
      backLabel="Back"
      continueLabel="Continue"
      showControls={true}
      onBack={() => undefined}
      onContinue={() => undefined}
      onProjectPress={() => undefined}
      onProjectOpen={() => undefined}
      projects={[
        { name: "Harbor Rowing Club", services: ["Branding", "Website design", "Strategy"], imageSrc: img("photo-1586023492125-27b2c045efd7"), href: "#harbor" },
        { name: "Fieldnote", services: ["Product design", "User experience"], imageSrc: img("photo-1497366216548-37526070297c"), href: "#fieldnote" },
        { name: "Lumen Clinic", services: ["Branding", "Packaging"], imageSrc: img("photo-1524758631624-e2822e304c36"), href: "#lumen" },
        { name: "Atlas Architects", services: ["Visual identity", "Brand guidelines"], imageSrc: img("photo-1517245386807-bb43f82c33c4"), href: "#atlas" },
        { name: "Moss & Co", services: ["Branding", "Packaging", "Strategy"], imageSrc: img("photo-1493663284031-b7e3aefcae8e"), href: "#moss" },
        { name: "Civic Lab", services: ["Naming", "Brand identity"], imageSrc: img("photo-1505693416388-ac5ce068fe85"), href: "#civic" },
        { name: "Orbit Pay", services: ["Product design", "Brand digital"], imageSrc: img("photo-1556761175-5973dc0f32e7"), href: "#orbit" },
        { name: "Tern Travel", services: ["Website design", "Art direction"], imageSrc: img("photo-1522071820081-009f0129c71c"), href: "#tern" },
        { name: "Quarry", services: ["Art direction", "Editorial design"], imageSrc: img("photo-1600880292203-757bb62b4baf"), href: "#quarry" },
      ]}
    />
  );
}
