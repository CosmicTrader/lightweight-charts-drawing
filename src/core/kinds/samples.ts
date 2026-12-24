/*
 * The points a curved tool is drawn and hit along: spiral, sine line,
 * Bezier curves, the arc through three points; and the rectangle's edge middles.
 */
import { bboxCorners, type Pt } from "../_shared";

/** Fib-spiral radii: one Fibonacci number per quarter turn, interpolated
 *  with a `frac^1.15` easing between steps. */
const FIB_SPIRAL_RADII = [0, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89];

/** Fib-spiral samples: the spiral starts AT p0 (radius 0), winds clockwise
 *  from the p0→p1 direction, and passes through p1 after exactly one full turn
 *  (radius fib(4)=5 scaled by |p0p1|/5); 2.5 turns total. Shared by the
 *  overlay renderer and the hit-test so both trace the same curve. */
export function spiralSamples(p1: Pt, p2: Pt, ccw = false): Pt[] {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const r0 = Math.hypot(dx, dy);
  if (r0 < 1e-6) return [];
  const baseAngle = Math.atan2(dy, dx);
  const out: Pt[] = [];
  const last = 50 * (FIB_SPIRAL_RADII.length - 1);
  for (let e = 0; e <= last; e++) {
    const t = e / 50; // quarter-turns travelled
    const lo = Math.floor(t);
    const hi = Math.ceil(t);
    if (hi >= FIB_SPIRAL_RADII.length) break;
    const frac = Math.pow(t - lo, 1.15);
    const r = (FIB_SPIRAL_RADII[lo] + (FIB_SPIRAL_RADII[hi] - FIB_SPIRAL_RADII[lo]) * frac) * (r0 / 5);
    // Counterclockwise: the turn runs the other way.
    const a = baseAngle + ((ccw ? -1 : 1) * e * Math.PI) / 100;
    out.push({ x: p1.x + Math.cos(a) * r, y: p1.y + Math.sin(a) * r });
  }
  return out;
}

/** Sine-line samples: p0→p1 span HALF a period (p0 = trough, p1 = the
 *  opposite extreme), amplitude = (p1.y − p0.y) / 2, and the wave repeats
 *  across the WHOLE pane. Shared by the overlay renderer and the hit-test. */
export function sineSamples(p1: Pt, p2: Pt, paneW: number): Pt[] {
  const half = Math.abs(p2.x - p1.x);
  if (half < 1e-3) return [];
  const height = p2.y - p1.y; // signed; 0 → flat line
  const step = Math.max(1, half / 30);
  const out: Pt[] = [];
  for (let x = 0; x <= paneW + step; x += step) {
    out.push({ x, y: p1.y + height / 2 - (Math.cos(((x - p1.x) * Math.PI) / half) * height) / 2 });
  }
  return out;
}

/** Quadratic Bézier samples; extend flags continue the parabola parametrically
 *  past t = 0 / 1 (the curve itself is extended, not a tangent ray). */
export function bezierSamples(pts: Pt[], extendLeft = false, extendRight = false): Pt[] {
  const [p0, p1, p2] = pts;
  const t0 = extendLeft ? -4 : 0;
  const t1 = extendRight ? 5 : 1;
  const n = Math.ceil(32 * (t1 - t0));
  const out: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = t0 + ((t1 - t0) * i) / n;
    const u = 1 - t;
    out.push({ x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x, y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y });
  }
  return out;
}

/** The points a curve or a double curve is bent by (Bezier controls, its ends included) and the points shown as its
 *  handles, which all lie on it. fmt 2 stores the handles: a curve's middle point is where it passes at t = 1/2, a
 *  double curve's two where it passes at t = 1/3 and 2/3. Older entries store the controls themselves, off the curve.
 *  With only the two ends (while it is being placed) it is straight. */
export function curvePoints(fmt: number | undefined, pts: Pt[]): { controls: Pt[]; handles: Pt[] } {
  const mix = (...f: number[]): Pt => ({
    x: f.reduce((s, k, i) => s + k * pts[i].x, 0),
    y: f.reduce((s, k, i) => s + k * pts[i].y, 0),
  });
  const a = pts[0];
  const b = pts[pts.length - 1];
  if (pts.length === 3) {
    return fmt === 2
      ? { controls: [a, mix(-1 / 2, 2, -1 / 2), b], handles: pts }
      : { controls: pts, handles: [a, mix(1 / 4, 1 / 2, 1 / 4), b] };
  }
  if (pts.length === 4) {
    return fmt === 2
      ? { controls: [a, mix(-5 / 6, 3, -3 / 2, 1 / 3), mix(1 / 3, -3 / 2, 3, -5 / 6), b], handles: pts }
      : { controls: pts, handles: [a, mix(8 / 27, 12 / 27, 6 / 27, 1 / 27), mix(1 / 27, 6 / 27, 12 / 27, 8 / 27), b] };
  }
  return { controls: [a, mix(1 / 2, 1 / 2), b], handles: pts };
}

/** Arc geometry: the arc is the 60° cap of a circle of radius = chord length,
 *  drawn in the chord's rotated frame and scaled vertically so the cap height
 *  equals the bulge point's perpendicular distance from the chord. Returns
 *  screen samples start → end, or null when the chord or the bulge is
 *  degenerate (render the plain chord then). */
export function arcSamples(a: Pt, b: Pt, c: Pt): Pt[] | null {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const u = Math.hypot(dx, dy);
  if (u < 1e-3) return null;
  const cos = dx / u;
  const sin = dy / u;
  // Signed perpendicular offset of the bulge point in the chord frame.
  const off = -sin * (c.x - a.x) + cos * (c.y - a.y);
  const l = Math.abs(off);
  if (l < 1) return null;
  const sign = off < 0 ? -1 : 1;
  const cap = 1 - Math.sqrt(3) / 2; // unscaled cap height, in chord lengths
  const scale = l / (u * cap);
  const out: Pt[] = [];
  for (let i = 0; i <= 48; i++) {
    // t sweeps 2π/3 → π/3 so samples run chord-start → chord-end.
    const t = (2 * Math.PI) / 3 - (i / 48) * (Math.PI / 3);
    const px = u / 2 + u * Math.cos(t);
    const py = sign * scale * u * (Math.sin(t) - Math.sqrt(3) / 2);
    out.push({ x: a.x + cos * px - sin * py, y: a.y + sin * px + cos * py });
  }
  return out;
}

/** Cubic Bézier samples; extend flags continue the cubic parametrically past
 *  t = 0 / 1 (see bezierSamples). */
export function cubicSamples(pts: Pt[], extendLeft = false, extendRight = false): Pt[] {
  const [p0, p1, p2, p3] = pts;
  const t0 = extendLeft ? -3 : 0;
  const t1 = extendRight ? 4 : 1;
  const n = Math.ceil(32 * (t1 - t0));
  const out: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = t0 + ((t1 - t0) * i) / n;
    const u = 1 - t;
    out.push({
      x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
      y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
    });
  }
  return out;
}

/** Rectangle edge midpoints (the 8-anchor rectangle): indices 4-7 continue
 *  the bboxCorners order — 4 = top, 5 = right, 6 = bottom, 7 = left. Each
 *  drags only its edge (see DrawingsOverlay applyDrag). */
export function rectEdgeMidpoints(a: Pt, b: Pt): [Pt, Pt, Pt, Pt] {
  const [tl, tr, br, bl] = bboxCorners(a, b);
  return [
    { x: (tl.x + tr.x) / 2, y: tl.y },
    { x: tr.x, y: (tr.y + br.y) / 2 },
    { x: (bl.x + br.x) / 2, y: br.y },
    { x: tl.x, y: (tl.y + bl.y) / 2 },
  ];
}
