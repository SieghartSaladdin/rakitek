const mod = (value: number, size: number) => ((value % size) + size) % size;
export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export type Point = { x: number; y: number };

export function wrapPosition(value: number, period: number) {
  return mod(value + period / 2, period) - period / 2;
}

/** Complete rows contain every project; adjacent rows are staggered by three cards. */
export function gridPeriods(count: number) {
  return { columns: count, rows: Math.max(1, Math.floor(count / 3)) };
}

export function gridCell(column: number, row: number, count: number) {
  return mod(column + 1 + mod(row + 1, gridPeriods(count).rows) * 3, count);
}

/** Tile geometry for a stage size. */
export function tileMetrics(width: number) {
  const cardWidth = clamp(width / 3.12, 245, 560);
  const cardHeight = (cardWidth * 498.006) / 458;
  const gap = Math.max(4, cardWidth * 0.014);
  return { cardWidth, cardHeight, stepX: cardWidth + gap, stepY: cardHeight + gap };
}

/** Pool layout (columns x rows) that always covers the stage plus a margin of one tile. */
export function poolSize(width: number, height: number, count: number) {
  const { stepX, stepY } = tileMetrics(width);
  const p = gridPeriods(count);
  return {
    columns: Math.ceil((Math.ceil(width / stepX) + 2) / p.columns) * p.columns,
    rows: Math.ceil((Math.ceil(height / stepY) + 2) / p.rows) * p.rows,
  };
}

/** Project a rectangle onto a quadrilateral with one CSS matrix3d. */
export function quadMatrix([p0, p1, p2, p3]: Point[], width: number, height: number) {
  const dx1 = p1.x - p3.x, dy1 = p1.y - p3.y, dx2 = p2.x - p3.x, dy2 = p2.y - p3.y;
  const sx = p0.x - p1.x - p2.x + p3.x, sy = p0.y - p1.y - p2.y + p3.y;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = den ? (sx * dy2 - dx2 * sy) / den : 0;
  const h = den ? (dx1 * sy - sx * dy1) / den : 0;
  const a = p1.x - p0.x + g * p1.x, b = p2.x - p0.x + h * p2.x;
  const d = p1.y - p0.y + g * p1.y, e = p2.y - p0.y + h * p2.y;
  return `matrix3d(${a / width},${d / width},0,${g / width},${b / height},${e / height},0,${h / height},0,0,1,0,${p0.x},${p0.y},0,1)`;
}

/** Direction from screen centre, scaled past the viewport edge (tile fly-in/out). */
export function flightOffset(card: Element) {
  const r = card.getBoundingClientRect();
  let dx = r.left + r.width / 2 - innerWidth / 2, dy = r.top + r.height / 2 - innerHeight / 2;
  const length = Math.hypot(dx, dy) || 1;
  dx = (dx / length) * innerWidth * 1.4;
  dy = (dy / length) * innerHeight * 1.6;
  if (length < 60) {
    dx = innerWidth;
    dy = -innerHeight;
  }
  return { dx, dy };
}
