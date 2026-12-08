"use client";

import { GarcyClientLogoWall } from "./component";

const NAMES = ["NORTHWIND", "Lumen", "ATLAS", "orbit", "Quarry", "CIVIC LAB", "MOSS CO", "TERN", "Fieldnote", "HARBOR", "kite", "Solace", "PIER", "Vela"];

const logo = (name: string, i: number) => {
  const weight = i % 3 === 0 ? 700 : i % 3 === 1 ? 500 : 400;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${name.length * 15 + 8}' height='32'><text x='4' y='23' textLength='${name.length * 15}' lengthAdjust='spacingAndGlyphs' fill='white' fill-opacity='.85' font-family='Arial, sans-serif' font-size='20' font-weight='${weight}' letter-spacing='${i % 2 ? 1 : -0.5}'>${name}</text></svg>`;
  return { src: `data:image/svg+xml,${encodeURIComponent(svg)}`, alt: name };
};

export default function GarcyClientLogoWallPreview() {
  return <GarcyClientLogoWall id="clients" layout="standalone" logos={NAMES.map(logo)} visibleCount={11} label="Selected clients" rotate={true} className="" />;
}
