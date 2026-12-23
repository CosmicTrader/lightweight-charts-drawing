/*
 * The tools drawn through a run of points: the harmonic and chart patterns, the
 * Elliott waves, polyline, path, brush and highlighter. Their scenes are in
 * scene/patterns.ts.
 */
import { endpointHit, pointInPolygon, strokeTolerance, type HitResult, type Pt } from "../_shared";
import { BLUE, DEEP_PURPLE, MINTY, ORANGE, SKY } from "../defaults";
import { elliottLabelLayout } from "../kinds/elliott";
import { background, filled, inRect, polylineHit } from "../kinds/hit-helpers";
import { sceneLabeledPolyline } from "../scene/patterns";
import type { Drawing } from "../types";
import type { HitContext, ToolDefinition } from "./definition";
import { afterAnchors, BODY, legs, onLines, orDrawn } from "./press";

const scene: ToolDefinition["scene"] = (d, pts, { coords, selected }) => sceneLabeledPolyline(d, pts, selected, d.style, coords);

const outlineHit = (d: Drawing, pts: Pt[], cursor: Pt): HitResult | null => (onLines(legs(pts), cursor, strokeTolerance(d.style)) ? BODY : null);
const inside = (d: Drawing, polygon: Pt[], cursor: Pt): boolean => filled(d) && polygon.length >= 3 && pointInPolygon(cursor.x, cursor.y, polygon);

/** XABCD and cypher: the legs, then the two triangles X-A-B and B-C-D. */
const trianglesHit = (d: Drawing, pts: Pt[], cursor: Pt): HitResult | null =>
  outlineHit(d, pts, cursor) ?? ((inside(d, pts.slice(0, 3), cursor) || (pts.length >= 5 && inside(d, pts.slice(2, 5), cursor))) ? background() : null);

/** The legs, then the inside of all the points. */
const filledHit = (d: Drawing, pts: Pt[], cursor: Pt): HitResult | null => outlineHit(d, pts, cursor) ?? (inside(d, pts, cursor) ? background() : null);

/** Polyline: once closed and filled, its closing side and its inside too. */
function polygonHit(d: Drawing, pts: Pt[], cursor: Pt): HitResult | null {
  if (d.closed !== true || !filled(d) || pts.length < 2) return outlineHit(d, pts, cursor);
  return filledHit(d, [...pts, pts[0]], cursor);
}

/** Elliott waves: the labels are handles of their points; then the wave, while it is shown. */
function elliottHit(d: Drawing, pts: Pt[], cursor: Pt, { selected }: HitContext): HitResult | null {
  const label = elliottLabelLayout(d, pts, selected).find((l) => inRect(cursor, l.cx - l.radius, l.cy - l.radius, l.cx + l.radius, l.cy + l.radius));
  if (label) return { hit: "handle", handleIndex: label.index };
  return d.style.showWave === false ? null : outlineHit(d, pts, cursor);
}

/** Brush and highlighter: only the two ends are handles, not every sampled point. */
function strokeHit(d: Drawing, pts: Pt[], cursor: Pt): HitResult | null {
  if (!pts.length) return null;
  const last = pts.length - 1;
  const end = endpointHit([pts[0], pts[last]], cursor);
  if (end?.hit === "handle") return { hit: "handle", handleIndex: end.handleIndex === 0 ? 0 : last };
  return polylineHit(pts, cursor, strokeTolerance(d.style));
}

export const PATTERN_TOOLS = {
  "abcd-pattern": {
    // Factories: abcd teal green + white labels; xabcd / cypher blue line +
    // background @ transparency 85, white labels.
    spec: { kind: "abcd-pattern", pointCount: 4, preview: "line", isBbox: false, defaults: { color: MINTY, width: 2, textColor: "#ffffff", fontSize: 12 } },
    scene,
    hit: orDrawn(afterAnchors(outlineHit), scene),
  },
  "xabcd-pattern": {
    spec: { kind: "xabcd-pattern", pointCount: 5, preview: "line", isBbox: false, defaults: { color: BLUE, width: 2, textColor: "#ffffff", backgroundColor: BLUE, fillBackground: true, transparency: 85, fontSize: 12 } },
    scene,
    hit: orDrawn(afterAnchors(trianglesHit), scene),
  },
  "cypher-pattern": {
    spec: { kind: "cypher-pattern", pointCount: 5, preview: "line", isBbox: false, defaults: { color: BLUE, width: 2, textColor: "#ffffff", backgroundColor: BLUE, fillBackground: true, transparency: 85, fontSize: 12 } },
    scene,
    hit: orDrawn(afterAnchors(trianglesHit), scene),
  },
  "head-and-shoulders": {
    spec: { kind: "head-and-shoulders", pointCount: 7, preview: "line", isBbox: false, defaults: { color: MINTY, width: 2, textColor: "#ffffff", fontSize: 12, fillBackground: true, backgroundColor: MINTY, transparency: 85 } },
    scene,
    hit: afterAnchors(outlineHit),
  },
  "triangle-pattern": {
    spec: { kind: "triangle-pattern", pointCount: 4, preview: "line", isBbox: false, defaults: { color: DEEP_PURPLE, width: 2, textColor: "#ffffff", fontSize: 12, fillBackground: true, backgroundColor: DEEP_PURPLE, transparency: 85 } },
    scene,
    hit: afterAnchors(filledHit),
  },
  "three-drives-pattern": {
    spec: { kind: "three-drives-pattern", pointCount: 7, preview: "line", isBbox: false, defaults: { color: DEEP_PURPLE, width: 2, textColor: "#ffffff", fontSize: 12 } },
    scene,
    hit: orDrawn(afterAnchors(outlineHit), scene),
  },
  "elliott-impulse": {
    spec: { kind: "elliott-impulse", pointCount: 6, preview: "line", isBbox: false, defaults: { color: "#3d85c6", width: 2 } },
    scene,
    hit: afterAnchors(elliottHit),
  },
  "elliott-correction": {
    spec: { kind: "elliott-correction", pointCount: 4, preview: "line", isBbox: false, defaults: { color: "#3d85c6", width: 2 } },
    scene,
    hit: afterAnchors(elliottHit),
  },
  "elliott-triangle": {
    spec: { kind: "elliott-triangle", pointCount: 6, preview: "line", isBbox: false, defaults: { color: ORANGE, width: 2 } },
    scene,
    hit: afterAnchors(elliottHit),
  },
  "elliott-double-combo": {
    spec: { kind: "elliott-double-combo", pointCount: 4, preview: "line", isBbox: false, defaults: { color: "#6aa84f", width: 2 } },
    scene,
    hit: afterAnchors(elliottHit),
  },
  "elliott-triple-combo": {
    spec: { kind: "elliott-triple-combo", pointCount: 6, preview: "line", isBbox: false, defaults: { color: "#6aa84f", width: 2 } },
    scene,
    hit: afterAnchors(elliottHit),
  },
  polyline: {
    spec: { kind: "polyline", pointCount: 2, preview: "line", isBbox: false, variableLength: true, defaults: { color: SKY, width: 2, fillBackground: true, transparency: 80 } },
    scene,
    hit: afterAnchors(polygonHit),
  },
  path: {
    // Path factory: width 2, no left end, arrow right end.
    spec: { kind: "path", pointCount: 2, preview: "line", isBbox: false, variableLength: true, defaults: { width: 2, leftEnd: 0, rightEnd: 1 } },
    scene,
    hit: afterAnchors(outlineHit),
  },
  brush: {
    // Brush factory: no fill (backgroundColor rgba(0, 188, 212, 0.2) =
    // cyan at transparency 80), no line ends.
    spec: { kind: "brush", pointCount: 2, preview: "line", isBbox: false, freehand: true, defaults: { color: SKY, width: 2, fillBackground: false, backgroundColor: SKY, transparency: 80, leftEnd: 0, rightEnd: 0 } },
    scene,
    hit: orDrawn(strokeHit, scene),
  },
  highlighter: {
    spec: { kind: "highlighter", pointCount: 2, preview: "line", isBbox: false, freehand: true, defaults: { color: "#f23645", width: 20 } },
    scene,
    hit: orDrawn(strokeHit, scene),
  },
} satisfies Record<string, ToolDefinition>;
