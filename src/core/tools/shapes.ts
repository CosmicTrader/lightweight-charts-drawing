/*
 * The shapes and the cycles: rectangle, rotated rectangle, circle, ellipse,
 * triangle, arc, curves, sector, cyclic lines, sine line, time cycles.
 */
import { distToSegment, endpointHit, pointInPolygon, strokeTolerance, type HitResult, type Pt } from "../_shared";
import { background, filled, grabbedWhenSelected, inBox, onOutline, rectangleHit, sampledHit } from "../kinds/hit-helpers";
import { rectangleTextLayout } from "../kinds/rectangle-text";
import { arcSamples, bezierSamples, cubicSamples, curvePoints, sineSamples } from "../kinds/samples";
import { rotatedRectCorners } from "../rotated-rect";
import {
  sceneArc, sceneCircle, sceneCurve, sceneCyclicLines, sceneEllipse, sceneRectangle, sceneRotatedRectangle, sceneSector, sceneSineLine,
  sceneTimeCycles, sceneTriangle,
} from "../scene/shapes";
import type { Drawing } from "../types";
import type { ToolDefinition } from "./definition";

/** The rectangle tool: 8 anchors (4 corners + 4 edge midpoints), the
 *  border (with the extend flags the box runs past the pane edge on that
 *  side), the text box (also outside the box), then the fill. */
function rectangleToolHit(drawing: Drawing, pts: Pt[], cursor: Pt, paneW: number, tol: number): HitResult | null {
  const h = rectangleHit(pts, cursor, true);
  if (h?.hit === "handle") return h;
  const s = drawing.style;
  const [a, b] = pts;
  const lw = s.width ?? 1;
  const left = s.extendLeft ? -lw : Math.min(a.x, b.x);
  const right = s.extendRight ? paneW + lw : Math.max(a.x, b.x);
  const top = Math.min(a.y, b.y);
  const bottom = Math.max(a.y, b.y);
  const box: Pt[] = [{ x: left, y: top }, { x: right, y: top }, { x: right, y: bottom }, { x: left, y: bottom }];
  if (onOutline(cursor, box, tol)) return { hit: "body" };
  const text = rectangleTextLayout(drawing, pts, paneW)?.box;
  if (text && inBox(cursor, text)) return { hit: "body" };
  if (filled(drawing) && cursor.x >= left && cursor.x <= right && cursor.y >= top && cursor.y <= bottom) return background();
  return null;
}

/** Circle: center = p0, radius = screen distance to p1 (the two stored
 *  points are the anchors). The ring, then the fill inside it. */
function circleHit(drawing: Drawing, pts: Pt[], cursor: Pt, tol: number): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  const [c, e] = pts;
  const r = Math.hypot(e.x - c.x, e.y - c.y);
  const d = Math.hypot(cursor.x - c.x, cursor.y - c.y);
  if (Math.abs(d - r) <= tol) return { hit: "body" };
  return d < r && filled(drawing) ? background() : null;
}

/** Rotated ellipse: p0/p1 = major axis, p2 = half-height point. Cursor is
 *  transformed into the ellipse frame for the containment test. */
function ellipse3Hit(drawing: Drawing, pts: Pt[], cursor: Pt, tol: number): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  const [a, b, c] = pts;
  if (!c) return null;
  const cx = (a.x + b.x) / 2;
  const cy = (a.y + b.y) / 2;
  const rx = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y) / 2);
  const ang = Math.atan2(b.y - a.y, b.x - a.x);
  const nx = -Math.sin(ang);
  const ny = Math.cos(ang);
  const ry = Math.max(1, Math.abs((c.x - cx) * nx + (c.y - cy) * ny));
  // Rotate the cursor into the unrotated frame.
  const dx = cursor.x - cx;
  const dy = cursor.y - cy;
  const lx = dx * Math.cos(-ang) - dy * Math.sin(-ang);
  const ly = dx * Math.sin(-ang) + dy * Math.cos(-ang);
  // The outline: inside the ellipse grown by tol, outside the one shrunk by
  // tol (a thin ellipse is all outline); the fill inside that.
  if ((lx / (rx + tol)) ** 2 + (ly / (ry + tol)) ** 2 > 1) return null;
  const inner = rx > tol && ry > tol && (lx / (rx - tol)) ** 2 + (ly / (ry - tol)) ** 2 < 1;
  if (!inner) return { hit: "body" };
  return filled(drawing) ? background() : null;
}

/** Rotated rectangle: pts 0-1 are one edge; pt2 sets the perpendicular width. */
function rotatedRectHit(drawing: Drawing, pts: Pt[], cursor: Pt, tol: number): HitResult | null {
  const fmt2 = drawing.fmt === 2;
  const corners = rotatedRectCorners(pts, fmt2);
  // fmt 2: anchors p0, p1 + the 4 corners; a corner drags p2 (index 2+).
  const anchors = fmt2 ? [pts[0], pts[1], ...corners] : pts;
  const h = endpointHit(anchors, cursor);
  if (h) return h;
  if (onOutline(cursor, corners, tol)) return { hit: "body" };
  return filled(drawing) && pointInPolygon(cursor.x, cursor.y, corners) ? background() : null;
}

/** Curve and double curve: the handles, then the stroke with its extensions. */
function curveHit(drawing: Drawing, pts: Pt[], cursor: Pt): HitResult | null {
  const { controls, handles } = curvePoints(drawing.fmt, pts);
  const { extendLeft, extendRight } = drawing.style;
  const samples = controls.length === 4 ? cubicSamples : bezierSamples;
  return sampledHit(samples(controls, !!extendLeft, !!extendRight), handles, cursor, strokeTolerance(drawing.style));
}

function triangleHit(drawing: Drawing, pts: Pt[], cursor: Pt, tol: number): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  if (onOutline(cursor, pts, tol)) return { hit: "body" };
  return filled(drawing) && pts.length >= 3 && pointInPolygon(cursor.x, cursor.y, pts) ? background() : null;
}

/** Sector: the anchors, the edges, the arc, then the filled wedge. */
function sectorHit(drawing: Drawing, pts: Pt[], cursor: Pt, tol: number): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  const [p0, p1, p2raw] = pts;
  if (!p2raw) return distToSegment(cursor.x, cursor.y, p0, p1) <= tol ? { hit: "body" } : null;
  const len1 = Math.hypot(p1.x - p0.x, p1.y - p0.y);
  if (len1 < 1e-6) return null;
  const a1 = Math.atan2(p1.y - p0.y, p1.x - p0.x);
  const a2 = Math.atan2(p2raw.y - p0.y, p2raw.x - p0.x);
  const p2 = { x: p0.x + Math.cos(a2) * len1, y: p0.y + Math.sin(a2) * len1 };
  if (distToSegment(cursor.x, cursor.y, p0, p1) <= tol || distToSegment(cursor.x, cursor.y, p0, p2) <= tol) return { hit: "body" };
  let sweep = a2 - a1;
  while (sweep > Math.PI) sweep -= 2 * Math.PI;
  while (sweep < -Math.PI) sweep += 2 * Math.PI;
  const r = Math.hypot(cursor.x - p0.x, cursor.y - p0.y);
  let ang = Math.atan2(cursor.y - p0.y, cursor.x - p0.x) - a1;
  while (ang > Math.PI) ang -= 2 * Math.PI;
  while (ang < -Math.PI) ang += 2 * Math.PI;
  const inSweep = sweep >= 0 ? ang >= -0.05 && ang <= sweep + 0.05 : ang <= 0.05 && ang >= sweep - 0.05;
  if (!inSweep) return null;
  if (Math.abs(r - len1) <= tol) return { hit: "body" };
  return r < len1 && filled(drawing) ? background() : null;
}

/** Cyclic lines: vertical lines from p0 stepping by the SIGNED p0→p1
 *  interval — one direction only, to the pane edge — plus the dashed anchor
 *  connector. Any repeat line or the connector is the body. */
function cyclicLinesHit(pts: Pt[], cursor: Pt, paneW: number, tol: number): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  const [p1, p2] = pts;
  const unit = p2.x - p1.x;
  if (Math.abs(unit) < 1e-3) return null;
  for (let x = p1.x; unit > 0 ? x <= paneW + tol : x >= -tol; x += unit) {
    if (Math.abs(cursor.x - x) <= tol) return { hit: "body" };
  }
  if (distToSegment(cursor.x, cursor.y, p1, p2) <= tol) return { hit: "body" };
  return null;
}

/** Time cycles: contiguous semicircles of diameter = the anchor Δx,
 *  bulging UP from the baseline at p0.y, repeated across the whole pane. */
function timeCyclesHit(pts: Pt[], cursor: Pt, paneW: number, tol: number): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  const [p1, p2] = pts;
  const unit = Math.abs(p2.x - p1.x);
  if (unit < 1e-3) return null;
  const baseY = p1.y;
  if (cursor.y - baseY > tol) return null; // arcs live above the baseline
  const r = unit / 2;
  const startX = Math.min(p1.x, p2.x);
  const k0 = Math.floor((-startX) / unit) - 1;
  const k1 = Math.ceil((paneW - startX) / unit) + 1;
  for (let k = k0; k <= k1; k++) {
    const cx = startX + k * unit + r;
    const dist = Math.hypot(cursor.x - cx, cursor.y - baseY);
    if (Math.abs(dist - r) <= tol) return { hit: "body" };
  }
  return null;
}

export const SHAPE_TOOLS = {
  rectangle: {
    spec: { kind: "rectangle", pointCount: 2, preview: "rect", isBbox: true, hotkey: "Alt + Shift + R", defaults: { color: "#9c27b0", width: 2, fillBackground: true, backgroundColor: "#9c27b0", transparency: 50, rectMiddleLine: { visible: false, color: "#9c27b0", width: 1, style: "dashed" } } },
    scene: (d, pts, { w, selected, hovered }) => sceneRectangle(d, pts, selected, w, d.style, hovered),
    hit: (d, pts, cursor, { w, coords, selected }) => grabbedWhenSelected(rectangleToolHit(d, pts, cursor, coords?.timeAxis().width || w, strokeTolerance(d.style)), selected),
  },
  "rotated-rectangle": {
    spec: { kind: "rotated-rectangle", pointCount: 3, preview: "line", isBbox: false, defaults: { color: "#4caf50", width: 2, fillBackground: true, backgroundColor: "#4caf50", transparency: 50 } },
    scene: (d, pts, { selected }) => sceneRotatedRectangle(d, pts, selected, d.style),
    hit: (d, pts, cursor) => rotatedRectHit(d, pts, cursor, strokeTolerance(d.style)),
  },
  circle: {
    spec: { kind: "circle", pointCount: 2, preview: "line", isBbox: false, defaults: { width: 2, color: "#ff9800", fillBackground: true, backgroundColor: "#ff9800", transparency: 80 } },
    scene: (d, pts, { selected, hovered }) => sceneCircle(d, pts, selected, d.style, hovered),
    hit: (d, pts, cursor, { selected }) => grabbedWhenSelected(circleHit(d, pts, cursor, strokeTolerance(d.style)), selected),
  },
  ellipse: {
    spec: { kind: "ellipse", pointCount: 3, preview: "line", isBbox: false, defaults: { width: 2, color: "#f23645", fillBackground: true, backgroundColor: "#f23645", transparency: 50 } },
    scene: (d, pts, { selected, hovered }) => sceneEllipse(d, pts, selected, d.style, hovered),
    hit: (d, pts, cursor, { selected }) => grabbedWhenSelected(ellipse3Hit(d, pts, cursor, strokeTolerance(d.style)), selected),
  },
  triangle: {
    spec: { kind: "triangle", pointCount: 3, preview: "none", isBbox: false, defaults: { width: 2, color: "#089981", fillBackground: true, backgroundColor: "#089981", transparency: 80 } },
    scene: (d, pts, { selected, hovered }) => sceneTriangle(pts, selected, d.style, hovered),
    hit: (d, pts, cursor) => triangleHit(d, pts, cursor, strokeTolerance(d.style)),
  },
  arc: {
    spec: { kind: "arc", pointCount: 3, preview: "line", isBbox: false, defaults: { width: 2, color: "#e91e63", fillBackground: true, backgroundColor: "#e91e63", transparency: 80 } },
    scene: (d, pts, { selected }) => sceneArc(pts, selected, d.style),
    hit: (d, pts, cursor) => sampledHit((pts.length === 3 ? arcSamples(pts[0], pts[1], pts[2]) : null) ?? [pts[0], pts[1]], pts, cursor, strokeTolerance(d.style)),
  },
  curve: {
    spec: { kind: "curve", pointCount: 2, preview: "line", isBbox: false, defaults: { width: 2, fillBackground: false, backgroundColor: "#2962ff", transparency: 50 } },
    scene: (d, pts, { selected }) => sceneCurve(d, pts, selected, d.style),
    hit: curveHit,
  },
  "double-curve": {
    spec: { kind: "double-curve", pointCount: 2, preview: "line", isBbox: false, defaults: { color: "#673ab7", width: 2, fillBackground: false, backgroundColor: "#673ab7", transparency: 80 } },
    scene: (d, pts, { selected }) => sceneCurve(d, pts, selected, d.style),
    hit: curveHit,
  },
  sector: {
    spec: { kind: "sector", pointCount: 3, preview: "line", isBbox: false, defaults: { color: "#9c9c9c", width: 2, fillBackground: true, transparency: 80, sectorColor1: "#2962ff", sectorColor2: "#9c27b0" } },
    scene: (d, pts, { selected }) => sceneSector(pts, selected, d.style),
    hit: (d, pts, cursor) => sectorHit(d, pts, cursor, strokeTolerance(d.style)),
  },
  "cyclic-lines": {
    spec: { kind: "cyclic-lines", pointCount: 2, preview: "line", isBbox: false, defaults: { color: "#80ccdb", width: 2 } },
    scene: (d, pts, { w, h, selected }) => sceneCyclicLines(pts, selected, w, h, d.style),
    hit: (d, pts, cursor, { w }) => cyclicLinesHit(pts, cursor, w, strokeTolerance(d.style)),
  },
  "sine-line": {
    spec: { kind: "sine-line", pointCount: 2, preview: "line", isBbox: false, defaults: { color: "#159980", width: 2 } },
    scene: (d, pts, { w, selected }) => sceneSineLine(pts, selected, w, d.style),
    hit: (d, pts, cursor, { w }) => sampledHit(sineSamples(pts[0], pts[1], w), pts, cursor, strokeTolerance(d.style)),
  },
  "time-cycles": {
    spec: { kind: "time-cycles", pointCount: 2, preview: "line", isBbox: false, defaults: { color: "#159980", width: 2, fillBackground: true, backgroundColor: "#6aa84f", transparency: 50 } },
    scene: (d, pts, { w, selected }) => sceneTimeCycles(pts, selected, w, d.style),
    hit: (d, pts, cursor, { w }) => timeCyclesHit(pts, cursor, w, strokeTolerance(d.style)),
  },
} satisfies Record<string, ToolDefinition>;
