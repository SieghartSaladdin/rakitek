const NAMES = ["NORTHWIND", "Lumen", "ATLAS", "orbit", "Quarry", "CIVIC LAB", "MOSS CO", "TERN", "Fieldnote", "HARBOR", "kite", "Solace", "PIER", "Vela", "OAKS"];

/** Neutral wordmarks (fifteen, like the source: eleven on the wall, four rotate in). */
export const DEMO_LOGOS = NAMES.map((name, i) => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${name.length * 15 + 8}' height='32'><text x='4' y='23' textLength='${name.length * 15}' lengthAdjust='spacingAndGlyphs' fill='white' fill-opacity='.85' font-family='Arial, sans-serif' font-size='20' font-weight='${i % 2 ? 700 : 400}'>${name}</text></svg>`;
  return { name, src: `data:image/svg+xml,${encodeURIComponent(svg)}` };
});
