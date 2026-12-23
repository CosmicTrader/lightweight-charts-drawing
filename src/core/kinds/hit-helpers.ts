/*
 * What the hit tests of the tools share: distances to outlines, boxes and
 * bands, and what a press on a fill counts as.
 */
import { bboxCorners, distToSegment, endpointHit, hitSlopExtra, hitTolerance, strokeTolerance, type HitResult, type Pt } from "../_shared";
import type { Drawing } from "../types";
import { rectEdgeMidpoints } from "./samples";

/** A press on a fill, off the strokes (see HitResult `background`). */
export const background = (): HitResult => ({ hit: "body", background: true });

/** Rectangle, circle, ellipse and the box tools (ranges, positions): the
 *  fill of the selected shape is its body, so a press there keeps the
 *  selection and drags it; unselected it stays a background hit. */
export const grabbedWhenSelected = (hit: HitResult | null, selected: boolean): HitResult | null =>
  selected && hit?.hit === "body" && hit.background ? { hit: "body" } : hit;

/** The fill of a filled shape hits only while it is drawn. */
export const filled = (d: Drawing): boolean => d.style.fillBackground !== false;

/** Cursor within `tol` of a closed polygon's sides. */
export function onOutline(cursor: Pt, poly: Pt[], tol: number): boolean {
  for (let i = 0; i < poly.length; i++) {
    if (distToSegment(cursor.x, cursor.y, poly[i], poly[(i + 1) % poly.length]) <= tol) return true;
  }
  return false;
}

/** Cursor within `tol` of the horizontal segment at `y` from `x0` to `x1`. */
export function nearH(c: Pt, y: number, x0: number, x1: number, tol: number): boolean {
  return Math.abs(c.y - y) <= tol && c.x >= Math.min(x0, x1) - tol && c.x <= Math.max(x0, x1) + tol;
}

/** Cursor within `tol` of the vertical segment at `x` from `y0` to `y1`. */
export function nearV(c: Pt, x: number, y0: number, y1: number, tol: number): boolean {
  return Math.abs(c.x - x) <= tol && c.y >= Math.min(y0, y1) - tol && c.y <= Math.max(y0, y1) + tol;
}

/** Cursor inside the box spanned by two corners (no slop: the edges hit as lines). */
export function inSpan(c: Pt, x0: number, y0: number, x1: number, y1: number): boolean {
  return c.x >= Math.min(x0, x1) && c.x <= Math.max(x0, x1) && c.y >= Math.min(y0, y1) && c.y <= Math.max(y0, y1);
}

/** (dx, dy) from the centre within `tol` of the outline of an axis-aligned
 *  ellipse with half-axes rx, ry (a thin ellipse is all outline). */
export function onEllipse(dx: number, dy: number, rx: number, ry: number, tol: number): boolean {
  if ((dx / (rx + tol)) ** 2 + (dy / (ry + tol)) ** 2 > 1) return false;
  return !(rx > tol && ry > tol && (dx / (rx - tol)) ** 2 + (dy / (ry - tol)) ** 2 < 1);
}

/** Stroke slop of a line drawn at its own width. */
export const lineTol = (s: Drawing["style"], width: number | undefined): number => strokeTolerance({ ...s, width: width ?? s.width });

/** Inside a box drawn without hit slop (text, label), grown by the extra slop
 *  of a touch press (none for a mouse). */
export function inBox(c: Pt, b: { left: number; top: number; width: number; height: number }): boolean {
  return inRect(c, b.left, b.top, b.left + b.width, b.top + b.height);
}

/** inBox for left / top / right / bottom bounds. */
export function inRect(c: Pt, left: number, top: number, right: number, bottom: number): boolean {
  const e = hitSlopExtra();
  return c.x >= left - e && c.x <= right + e && c.y >= top - e && c.y <= bottom + e;
}

export function lineHit(pts: Pt[], cursor: Pt, tol = hitTolerance()): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  if (distToSegment(cursor.x, cursor.y, pts[0], pts[1]) <= tol) {
    return { hit: "body" };
  }
  return null;
}

/** A segment continued past its ends to beyond the pane (extend left /
 *  right: the extended part hits like the line). */
export function extendHitSeg(l: Pt, r: Pt, extL: boolean, extR: boolean, big: number): [Pt, Pt] {
  const dx = r.x - l.x, dy = r.y - l.y;
  const len = Math.hypot(dx, dy) || 1;
  return [
    extL ? { x: l.x - (dx / len) * big, y: l.y - (dy / len) * big } : l,
    extR ? { x: r.x + (dx / len) * big, y: r.y + (dy / len) * big } : r,
  ];
}

/** Cursor inside the band a + u·(b − a) + v·n, v in [lo, hi], u in [0, 1]
 *  (or open on an extended side). */
export function inBand(cursor: Pt, a: Pt, b: Pt, n: Pt, lo: number, hi: number, extL: boolean, extR: boolean): boolean {
  const ux = b.x - a.x, uy = b.y - a.y;
  const det = ux * n.y - uy * n.x;
  if (Math.abs(det) < 1e-9) return false;
  const px = cursor.x - a.x, py = cursor.y - a.y;
  const u = (px * n.y - py * n.x) / det;
  const v = (ux * py - uy * px) / det;
  return (extL || u >= 0) && (extR || u <= 1) && v >= Math.min(lo, hi) && v <= Math.max(lo, hi);
}

export function sampledHit(samples: Pt[], pts: Pt[], cursor: Pt, tol = hitTolerance()): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  return polylineHit(samples, cursor, tol);
}

export function polylineHit(samples: Pt[], cursor: Pt, tol = hitTolerance()): HitResult | null {
  for (let i = 1; i < samples.length; i++) {
    if (distToSegment(cursor.x, cursor.y, samples[i - 1], samples[i]) <= tol) {
      return { hit: "body" };
    }
  }
  return null;
}

export function rectangleHit(pts: Pt[], cursor: Pt, withMidpoints = false): HitResult | null {
  const [a, b] = pts;
  // Corners 0-3, then the edge midpoints 4-7.
  const ch = endpointHit(withMidpoints ? [...bboxCorners(a, b), ...rectEdgeMidpoints(a, b)] : bboxCorners(a, b), cursor);
  if (ch) return ch;
  const left = Math.min(a.x, b.x);
  const right = Math.max(a.x, b.x);
  const top = Math.min(a.y, b.y);
  const bottom = Math.max(a.y, b.y);
  if (
    cursor.x >= left - hitTolerance() &&
    cursor.x <= right + hitTolerance() &&
    cursor.y >= top - hitTolerance() &&
    cursor.y <= bottom + hitTolerance()
  ) {
    return { hit: "body" };
  }
  return null;
}
