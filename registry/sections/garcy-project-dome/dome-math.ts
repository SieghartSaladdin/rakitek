const mod = (value: number, size: number) => ((value % size) + size) % size;

export type Point = { x: number; y: number };

export function wrapPosition(value: number, period: number) {
  return mod(value + period / 2, period) - period / 2;
}

/** Complete rows contain every project; adjacent rows are staggered by three cards. */
export function gridPeriods(count: number) {
  return { columns: count, rows: Math.max(1, Math.floor(count / 3)) };
}
export function gridCell(column: number, row: number, count = 9) {
  return mod(column + 1 + mod(row + 1, gridPeriods(count).rows) * 3, count);
}

/** Project a rectangle onto a quadrilateral with one CSS matrix3d (caption included). */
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

/** Input only wakes an idle loop; it never postpones a pending frame or resets its clock. */
export function createFrameLoop(render: (time: number, dt: number) => boolean) {
  let pending: number | null = null, last = 0;
  function step(time: number) {
    pending = null;
    const dt = Math.min(40, Math.max(0, time - last));
    last = time;
    if (render(time, dt)) pending = requestAnimationFrame(step);
  }
  return {
    wake() { if (pending !== null) return; last = performance.now(); pending = requestAnimationFrame(step); },
    stop() { if (pending !== null) cancelAnimationFrame(pending); pending = null; },
  };
}

/** Direction from screen centre, scaled past the viewport edge (tile fly-in/out). */
export function flightOffset(card: Element) {
  const r = card.getBoundingClientRect();
  let dx = r.left + r.width / 2 - innerWidth / 2, dy = r.top + r.height / 2 - innerHeight / 2;
  const length = Math.hypot(dx, dy) || 1;
  dx = (dx / length) * innerWidth * 1.4;
  dy = (dy / length) * innerHeight * 1.6;
  if (length < 60) { dx = innerWidth; dy = -innerHeight; }
  return { dx, dy };
}
