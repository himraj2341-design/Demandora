export interface Point {
  x: number;
  y: number;
}

/** Maps a numeric series into SVG coordinates inside a w×h box with vertical padding. */
export function toPoints(values: number[], w: number, h: number, pad = 8, min?: number, max?: number): Point[] {
  const lo = min ?? Math.min(...values);
  const hi = max ?? Math.max(...values);
  const span = hi - lo || 1;
  const step = values.length > 1 ? w / (values.length - 1) : 0;
  return values.map((v, i) => ({
    x: +(i * step).toFixed(2),
    y: +(pad + (1 - (v - lo) / span) * (h - pad * 2)).toFixed(2),
  }));
}

/** Smooth Catmull-Rom spline converted to cubic Bézier segments. */
export function smoothPath(points: Point[], tension = 0.18): string {
  if (points.length < 2) return "";
  let d = `M${points[0].x},${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) * tension;
    const c1y = p1.y + (p2.y - p0.y) * tension;
    const c2x = p2.x - (p3.x - p1.x) * tension;
    const c2y = p2.y - (p3.y - p1.y) * tension;
    d += ` C${c1x.toFixed(2)},${c1y.toFixed(2)} ${c2x.toFixed(2)},${c2y.toFixed(2)} ${p2.x},${p2.y}`;
  }
  return d;
}

export function areaPath(points: Point[], h: number, tension?: number): string {
  const line = smoothPath(points, tension);
  const last = points[points.length - 1];
  return `${line} L${last.x},${h} L${points[0].x},${h} Z`;
}
