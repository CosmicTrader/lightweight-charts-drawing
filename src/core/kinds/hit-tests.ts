/*
 * Per-kind hit-test dispatch. Pure TS — no JSX, no Solid.
 *
 * Each kind has a hit-test fn that takes the kind's projected screen points
 * and the cursor; returns either a handle hit (with index) or a body hit,
 * or null. The overlay's render switch handles the visual side.
 *
 * Geometry primitives (distToSegment, pointInPolygon, bboxCorners,
 * GLYPH_HALF, HIT_TOLERANCE, HANDLE_RADIUS) live in ../_shared.ts. The slop
 * is read through hitTolerance() / handleHitRadius() / hitSlopExtra(), so
 * hitTestKind's `tolerance` (a touch press) widens every test at once.
 */
import {
  handleHitRadius,
  hitSlopExtra,
  hitTolerance,
  withHitTolerance,
  bboxCorners,
  distToSegment,
  endpointHit,
  pointInPolygon,
  strokeTolerance,
  type HitResult,
  type Pt,
} from "../_shared";
import { toolOf } from "../tools";
import { background, filled, grabbedWhenSelected, inBand, inBox, inRect, inSpan, lineHit, lineTol, nearH, nearV, onEllipse, onOutline, polylineHit, rectangleHit, sampledHit, extendHitSeg } from "./hit-helpers";
import { spiralSamples } from "./samples";
import { glyphHitTest } from "./_glyph";
import { elliottLabelLayout } from "./elliott";
import type { Drawing } from "../types";
import { FIB_TREND_LINE_DEFAULT, GANN_ARC_DEFAULTS, GANN_FAN_DEFAULTS, GANN_LEVEL_DEFAULTS, TREND_FIB_TIME_LEVEL_DEFAULTS } from "../specs";
import { FIB_CIRCLE_LEVEL_DEFAULTS, FIB_LEVEL_DEFAULTS, FIB_TIMEZONE_LEVEL_DEFAULTS, FIB_WEDGE_LEVEL_DEFAULTS, GANN_FAN_LEVEL_DEFAULTS, PARALLEL_CHANNEL_LEVEL_DEFAULTS, PITCHFORK_LEVEL_DEFAULTS, SPEED_ARC_LEVEL_DEFAULTS, SPEED_FAN_LEVEL_DEFAULTS } from "../specs";
import type { Coords } from "../coords";
import { withLabelContext } from "../labels";
import { positionAnchors } from "./position";
import { gannArcs, gannBox, gannFanLines, gannFrame, gannLevelLines } from "./gann-square";
import { gannBoxGeom } from "./gann-box";
import { FIB_CIRCLE_LEGACY_LEVELS, fibLevelGeom } from "./fib-levels";
import { activeLevels, levelWidth } from "../scene/levels";
import { gannFanDir } from "./gann-fan";
import { pitchforkExtendRight, pitchforkGeom } from "./pitchfork";
import { trendFibTimeLevels } from "./fib-time";
import { priceNoteLabel } from "./price-note";
import { anchoredVpBox, fixedVpBox, forecastArcSamples, regressionScreenLines, vwapBandLine, vwapScreenSeries } from "./data-series";
import { extendRay, speedFanGeometry } from "./speed-fan";
import { barsPatternGeometry } from "./bars-pattern";
import { arrowMarkBounds, arrowMarkDir, arrowMarkTextBox } from "./arrow-mark";
import { tableAnchors, tableEdgeIndex, tableHitCell, tableLayout } from "./table";
import { imageAnchors, imageBox } from "./images";
import { signpostLayout } from "./signpost";
import { calloutLayout, commentLayout, noteLayout, pinLayout, priceLabelLayout, priceLabelText, textToolLayout } from "./text-tools";

/** The hit under the cursor in a z-ordered list (last = topmost): the topmost
 *  handle / stroke / text hit of any drawing, else the topmost background
 *  (fill) hit. Background hits rank last, so a filled shape on top never
 *  hides the lines of the drawings under it. `fills: false` drops the
 *  background hits: a mouse press on a fill is ignored (the chart pans), a
 *  fill counts only for touch. */
export function pickTopmostHit<T>(
  items: readonly T[],
  test: (item: T) => HitResult | null,
  opts: { fills?: boolean } = {},
): { item: T; hit: HitResult } | null {
  const fills = opts.fills !== false;
  let bg: { item: T; hit: HitResult } | null = null;
  for (let i = items.length - 1; i >= 0; i--) {
    const hit = test(items[i]);
    if (!hit) continue;
    if (hit.hit === "body" && hit.background) {
      if (fills) bg ??= { item: items[i], hit };
      continue;
    }
    return { item: items[i], hit };
  }
  return bg;
}

function horizontalRayHit(pts: Pt[], cursor: Pt, tol = hitTolerance()): HitResult | null {
  const a = pts[0];
  if (Math.hypot(a.x - cursor.x, a.y - cursor.y) <= handleHitRadius()) {
    return { hit: "handle", handleIndex: 0 };
  }
  // Body only to the right of the anchor (the ray extends rightward).
  if (cursor.x >= a.x - handleHitRadius() && Math.abs(cursor.y - a.y) <= tol) {
    return { hit: "body" };
  }
  return null;
}

/** Fib retracement / trend-based fib extension (#40): the visible level lines
 *  (kinds/fib-levels, as drawn) and the trend line are the body; the band
 *  between the outermost levels is a background hit while the fill is on
 *  (like the fib channel), so a mouse press between the lines pans the chart. */
function fibLevelsHit(drawing: Drawing, pts: Pt[], cursor: Pt, width: number, coords: Coords | null): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  const s = drawing.style;
  const g = fibLevelGeom(drawing, pts, width, coords);
  if (!g) return null;
  const ys: number[] = [];
  for (const lvl of activeLevels(s, FIB_LEVEL_DEFAULTS)) {
    const y = g.yOf(lvl.coeff);
    if (nearH(cursor, y, g.left, g.right, lineTol(s, levelWidth(lvl, s)))) return { hit: "body" };
    ys.push(y);
  }
  const tl = s.fibTrendLine ?? FIB_TREND_LINE_DEFAULT;
  if (tl.visible) {
    const legs: [Pt, Pt][] = drawing.kind === "trend-based-fib-extension" ? [[pts[0], pts[1]], [pts[1], pts[2]]] : [[pts[0], pts[1]]];
    for (const [p, q] of legs) if (distToSegment(cursor.x, cursor.y, p, q) <= lineTol(s, tl.width)) return { hit: "body" };
  }
  if (!filled(drawing) || ys.length < 2) return null;
  return inSpan(cursor, g.left, Math.min(...ys), g.right, Math.max(...ys)) ? background() : null;
}

/** Position tool: 4 virtual anchors — 0 = entry (free), 1 = close
 *  point (time-only), 2 = stop (price-only), 3 = target (price-only) — plus
 *  the risk/reward box body. Anchors come from positionAnchors, the same
 *  source as the renderer, so a drawn handle is always the grabbed one. */
function positionHit(drawing: Drawing, pts: Pt[], cursor: Pt, coords: Coords | null | undefined): HitResult | null {
  if (!drawing.points[0] || !drawing.points[1]) return null;
  const geo = positionAnchors(drawing, pts, coords);
  if (!geo) return null;
  const { anchors, yStop, yTarget } = geo;
  const [a, b] = pts;
  const ah = endpointHit(anchors, cursor);
  if (ah) return ah;
  // The entry, target and stop lines (#40); the zones (always filled) are a
  // background hit, the body while selected (box tools, like the rectangle).
  const left = Math.min(a.x, b.x);
  const right = Math.max(a.x, b.x);
  const tol = strokeTolerance(drawing.style);
  for (const y of [a.y, yTarget, yStop]) if (nearH(cursor, y, left, right, tol)) return { hit: "body" };
  return inSpan(cursor, left, yTarget, left + Math.max(8, right - left), yStop) ? background() : null;
}

function pitchforkHit(drawing: Drawing, pts: Pt[], cursor: Pt, width: number, height: number): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  const g = pitchforkGeom(drawing.kind, pts);
  if (!g) return null;
  const s = drawing.style;
  const far = (o: Pt) => pitchforkExtendRight(o, g.dir, width);
  // `extendLines`: the median and the level lines also run back.
  const big = (width + height) * 2;
  const dl = Math.hypot(g.dir.x, g.dir.y) || 1;
  const back = (o: Pt): Pt => (s.extendLines ? { x: o.x - (g.dir.x / dl) * big, y: o.y - (g.dir.y / dl) * big } : o);
  const lines: [Pt, Pt][] = [
    [back(g.pivot), far(g.pivot)],
    [pts[1], pts[2]],
  ];
  const levels = (s.levels ?? PITCHFORK_LEVEL_DEFAULTS).filter((l) => l.visible);
  for (const lvl of levels) {
    for (const sign of [1, -1] as const) {
      const o = { x: g.mid.x + g.half.x * lvl.coeff * sign, y: g.mid.y + g.half.y * lvl.coeff * sign };
      lines.push([back(o), far(o)]);
    }
  }
  for (const [a, b] of lines) {
    if (distToSegment(cursor.x, cursor.y, a, b) <= hitTolerance()) return { hit: "body" };
  }
  // Background: the filled bands between the median and the outermost
  // visible level on each side, forward from the p2-p3 segment (also
  // backwards with extend lines).
  if (s.fillBackground !== false && levels.length > 0) {
    const kmax = Math.max(...levels.map((l) => l.coeff));
    const b = { x: g.mid.x + g.dir.x, y: g.mid.y + g.dir.y };
    if (inBand(cursor, g.mid, b, g.half, -kmax, kmax, !!s.extendLines, true)) return background();
  }
  return null;
}

/** Gann fan: every visible level ray is hit-testable (kinds/gann-fan
 *  gannFanDir, as drawn). */
function gannFanHit(drawing: Drawing, pts: Pt[], cursor: Pt, width: number, height: number): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  const [a, b] = pts;
  const big = (width + height) * 2;
  const levels = (drawing.style.levels ?? GANN_FAN_LEVEL_DEFAULTS).filter((l) => l.visible);
  for (const lvl of levels) {
    const v = gannFanDir(a, b, lvl.coeff);
    const len = Math.hypot(v.x, v.y) || 1;
    const e = { x: a.x + (v.x / len) * big, y: a.y + (v.y / len) * big };
    if (distToSegment(cursor.x, cursor.y, a, e) <= hitTolerance()) return { hit: "body" };
  }
  return null;
}

/** Fib time zone: vertical lines at level-coeff multiples of the p0→p1 x
 *  distance (11 Fibonacci-sequence levels), plus the anchor connector. */
function fibTimeZoneHit(drawing: Drawing, pts: Pt[], cursor: Pt, tol: number): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  const unit = pts[1].x - pts[0].x;
  const levels = (drawing.style.levels ?? FIB_TIMEZONE_LEVEL_DEFAULTS).filter((l) => l.visible);
  for (const lvl of levels) {
    if (Math.abs(cursor.x - (pts[0].x + unit * lvl.coeff)) <= Math.max(tol, (lvl.width ?? 1) / 2 + 2)) {
      return { hit: "body" };
    }
  }
  if (distToSegment(cursor.x, cursor.y, pts[0], pts[1]) <= tol) return { hit: "body" };
  return null;
}

/** Fib circles (#40): the rings (and the trend line) are the body; inside the
 *  outermost ring is a background hit while the fill is on, so a mouse press
 *  between the rings pans the chart. Legacy entries (fmt 1): fixed rings
 *  around p0, no fill. */
function fibCirclesHit(drawing: Drawing, pts: Pt[], cursor: Pt): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  const s = drawing.style;
  const [a, b] = pts;
  if (drawing.fmt !== 2) {
    const r = Math.hypot(b.x - a.x, b.y - a.y);
    const d = Math.hypot(cursor.x - a.x, cursor.y - a.y);
    const tol = strokeTolerance(s);
    if (FIB_CIRCLE_LEGACY_LEVELS.some((k) => Math.abs(d - r * k) <= tol)) return { hit: "body" };
    return distToSegment(cursor.x, cursor.y, a, b) <= hitTolerance() ? { hit: "body" } : null;
  }
  // Model: ellipses centred on the p0-p1 midpoint, half-axes x coeff.
  const cx = (a.x + b.x) / 2;
  const cy = (a.y + b.y) / 2;
  const hx = Math.abs(b.x - a.x) / 2;
  const hy = Math.abs(b.y - a.y) / 2;
  const dx = cursor.x - cx;
  const dy = cursor.y - cy;
  const levels = (s.levels ?? FIB_CIRCLE_LEVEL_DEFAULTS).filter((l) => l.visible);
  for (const lvl of levels) {
    if (onEllipse(dx, dy, hx * lvl.coeff, hy * lvl.coeff, lineTol(s, levelWidth(lvl, s)))) return { hit: "body" };
  }
  const tl = s.fibTrendLine ?? FIB_TREND_LINE_DEFAULT;
  if (tl.visible && distToSegment(cursor.x, cursor.y, a, b) <= lineTol(s, tl.width)) return { hit: "body" };
  if (!filled(drawing) || levels.length === 0) return null;
  const k = Math.max(...levels.map((l) => l.coeff));
  return hx * k > 0 && hy * k > 0 && (dx / (hx * k)) ** 2 + (dy / (hy * k)) ** 2 <= 1 ? background() : null;
}

/** Parallel channel: 0/1 = main-edge ends, 2/3 = offset-edge ends, 4 =
 *  offset-edge middle (height), 5 = main-edge middle (move base). Body =
 *  either edge, the middle line, or the band interior. */
function parallelChannelHit(drawing: Drawing, pts: Pt[], cursor: Pt, tol: number, width: number, height: number): HitResult | null {
  const [a, b, c] = pts;
  const t = (b.x - a.x) === 0 ? 0 : (c.x - a.x) / (b.x - a.x);
  const dy = c.y - (a.y + (b.y - a.y) * t);
  const a2 = { x: a.x, y: a.y + dy };
  const b2 = { x: b.x, y: b.y + dy };
  const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  const anchors: Pt[] = [a, b, a2, b2, { x: mid.x, y: mid.y + dy }, mid];
  const ah = endpointHit(anchors, cursor);
  if (ah) return ah;
  // Every visible level line (extended with the extend flags) and, with the
  // background on, the band between the first and the last visible level (a
  // background hit).
  const s = drawing.style;
  const vis = (s.levels ?? PARALLEL_CHANNEL_LEVEL_DEFAULTS).filter((l) => l.visible);
  if (vis.length === 0) return null;
  const big = (width + height) * 2;
  for (const l of vis) {
    const o = dy * l.coeff;
    const [p, q] = extendHitSeg({ x: a.x, y: a.y + o }, { x: b.x, y: b.y + o }, !!s.extendLeft, !!s.extendRight, big);
    if (distToSegment(cursor.x, cursor.y, p, q) <= tol) return { hit: "body" };
  }
  if (s.fillBackground !== false && inBand(cursor, a, b, { x: 0, y: dy }, vis[0].coeff, vis[vis.length - 1].coeff, !!s.extendLeft, !!s.extendRight)) return background();
  return null;
}

/** Disjoint channel (mirror model): edge 2 = (p1.x, y(p2)) → (p0.x,
 *  y(p2) + (p1.y − p0.y)). Anchors: 0/1 = edge-1 ends, 2 = edge-2 end at
 *  p1.x (→ p2 price), 3 = edge-2 end at p0.x (→ p0 price via the mirror). */
function disjointChannelHit(drawing: Drawing, pts: Pt[], cursor: Pt, tol: number, width: number, height: number): HitResult | null {
  const [a, b, c] = pts;
  const P = { x: b.x, y: c.y };
  const A = { x: a.x, y: c.y + (b.y - a.y) };
  const anchors: Pt[] = [a, b, P, A];
  const ah = endpointHit(anchors, cursor);
  if (ah) return ah;
  // Both lines with the extend flags; no background hit.
  const s = drawing.style;
  const big = (width + height) * 2;
  for (const [l, r] of [[a, b], [A, P]] as const) {
    const [p, q] = extendHitSeg(l, r, !!s.extendLeft, !!s.extendRight, big);
    if (distToSegment(cursor.x, cursor.y, p, q) <= tol) return { hit: "body" };
  }
  return null;
}

/** Flat top/bottom channel: pts 0-1 are the sloped edge, pt2 the price of
 *  the flat edge. Hit either edge (extended) or an endpoint. */
function channelHit(drawing: Drawing, pts: Pt[], cursor: Pt, tol: number, width: number, height: number): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  // Flat top/bottom: the p0-p1 line and the flat line at p2's price over
  // the same bars, both with the extend flags; no background hit.
  const [a, b, c] = pts;
  const s = drawing.style;
  const big = (width + height) * 2;
  for (const [l, r] of [[a, b], [{ x: a.x, y: c.y }, { x: b.x, y: c.y }]] as const) {
    const [p, q] = extendHitSeg(l, r, !!s.extendLeft, !!s.extendRight, big);
    if (distToSegment(cursor.x, cursor.y, p, q) <= tol) return { hit: "body" };
  }
  return null;
}

/** Fib channel: level k = segment p0→p1 moved by coeff·(p2 − p0); the
 *  band between the lowest and highest visible level is a background hit,
 *  plus each level line. */
function fibChannelHit(drawing: Drawing, pts: Pt[], cursor: Pt, tol: number, width: number, height: number): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  const [a, b, c] = pts;
  if (!c) return distToSegment(cursor.x, cursor.y, a, b) <= tol ? { hit: "body" } : null;
  const s = drawing.style;
  const n = { x: c.x - a.x, y: c.y - a.y };
  const coeffs = (s.levels ?? FIB_LEVEL_DEFAULTS).filter((l) => l.visible).map((l) => l.coeff);
  if (coeffs.length === 0) return null;
  const big = (width + height) * 2;
  for (const k of coeffs) {
    const [p, q] = extendHitSeg({ x: a.x + n.x * k, y: a.y + n.y * k }, { x: b.x + n.x * k, y: b.y + n.y * k }, !!s.extendLeft, !!s.extendRight, big);
    if (distToSegment(cursor.x, cursor.y, p, q) <= tol) return { hit: "body" };
  }
  // The band between the lowest and highest visible level when the
  // background is on.
  if (s.fillBackground === false) return null;
  return inBand(cursor, a, b, n, Math.min(...coeffs), Math.max(...coeffs), !!s.extendLeft, !!s.extendRight) ? background() : null;
}

/** Range tools (#40): the drawn lines are the body (price range: the two price
 *  lines and the vertical distance line; date range: the two time lines and
 *  the horizontal distance line; date and price range: both distance lines
 *  and the border when drawn); the box is a background hit while the fill is
 *  on, the body while selected (like the rectangle). */
function priceRangeHit(drawing: Drawing, pts: Pt[], cursor: Pt, width: number): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  // The box between the two prices over the P0-P1 x range (extend flags
  // stretch it to the pane edges).
  const [a, b] = pts;
  const left = drawing.style.extendLeft ? 0 : Math.min(a.x, b.x);
  const right = drawing.style.extendRight ? width : Math.max(a.x, b.x);
  const tol = strokeTolerance(drawing.style);
  if (nearH(cursor, a.y, left, right, tol) || nearH(cursor, b.y, left, right, tol)) return { hit: "body" };
  if (nearV(cursor, Math.round((a.x + b.x) / 2), a.y, b.y, tol)) return { hit: "body" };
  return filled(drawing) && inSpan(cursor, left, a.y, right, b.y) ? background() : null;
}

function dateRangeHit(drawing: Drawing, pts: Pt[], cursor: Pt, height: number): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  // The box between the two times over the P0-P1 price range (extendTop /
  // extendBottom: to the pane edge).
  const [a, b] = pts;
  const top = drawing.style.extendTop ? 0 : Math.min(a.y, b.y);
  const bottom = drawing.style.extendBottom ? height : Math.max(a.y, b.y);
  const tol = strokeTolerance(drawing.style);
  if (nearV(cursor, a.x, top, bottom, tol) || nearV(cursor, b.x, top, bottom, tol)) return { hit: "body" };
  if (nearH(cursor, Math.round((a.y + b.y) / 2), a.x, b.x, tol)) return { hit: "body" };
  return filled(drawing) && inSpan(cursor, a.x, top, b.x, bottom) ? background() : null;
}

function dateAndPriceRangeHit(drawing: Drawing, pts: Pt[], cursor: Pt): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  // 2 anchors (P0, P1), the box, the border only with drawBorder.
  const s = drawing.style;
  const [a, b] = pts;
  const tol = strokeTolerance(s);
  if (nearH(cursor, Math.round((a.y + b.y) / 2), a.x, b.x, tol) || nearV(cursor, Math.round((a.x + b.x) / 2), a.y, b.y, tol)) return { hit: "body" };
  if (s.drawBorder && onOutline(cursor, bboxCorners(a, b), lineTol(s, s.borderWidth ?? 1))) return { hit: "body" };
  return filled(drawing) && inSpan(cursor, a.x, a.y, b.x, b.y) ? background() : null;
}

/* ---------- fib-fan / cycle / curve family (mirror DrawingsOverlay renderers) ---------- */

/** Fan rays from p1 through (p2.x, p1.y + dy*ratio), extended to the right edge. */
/** Speed-resistance fan: the coeff-0/1 rays + every visible ladder ray + the
 *  box edges are all hit targets (mirrors renderFibSpeedFan). */
/** Bars pattern: the anchors, then the drawn bars (each 2px bar, x ± 1,
 *  top to bottom, widened by the hit tolerance) or the line in line modes.
 *  Without a snapshot: the two vertical lines and the P0-P1 median. */
function barsPatternHit(drawing: Drawing, pts: Pt[], cursor: Pt, coords: Coords | null, tol = hitTolerance()): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  const g = barsPatternGeometry(drawing, pts, coords);
  if (!g) {
    const [a, b] = pts;
    if (Math.abs(cursor.x - a.x) <= tol || Math.abs(cursor.x - b.x) <= tol) return { hit: "body" };
    return distToSegment(cursor.x, cursor.y, a, b) <= tol ? { hit: "body" } : null;
  }
  if (g.lineMode) {
    for (let i = 1; i < g.line.length; i++) {
      if (distToSegment(cursor.x, cursor.y, g.line[i - 1], g.line[i]) <= tol) return { hit: "body" };
    }
    return null;
  }
  for (const b of g.bars) {
    if (Math.abs(cursor.x - b.x) <= 1 + tol && cursor.y >= b.top - tol && cursor.y <= b.bottom + tol) return { hit: "body" };
  }
  return null;
}

/** Arrow mark hit box: 19.5px wide, from the tip 22px along the arrow
 *  (up: below the point, down: above); the anchor first. */
function arrowMarkHit(drawing: Drawing, pts: Pt[], cursor: Pt): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  const c = pts[0];
  const b = arrowMarkBounds(arrowMarkDir(drawing.kind) ?? "up", c);
  if (inRect(cursor, b.left, b.top, b.right, b.bottom)) return { hit: "body" };
  // The text: inside its box.
  const box = arrowMarkTextBox(drawing, c);
  if (box && inBox(cursor, box)) return { hit: "body" };
  return null;
}

function speedFanHit(drawing: Drawing, pts: Pt[], cursor: Pt, width: number, coords: Coords | null): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  const [a, b] = pts;
  // Rays: p0 through every price level (on p1's bar) and every time level
  // (on p1's price), extended.
  const g = speedFanGeometry(drawing, pts, coords, SPEED_FAN_LEVEL_DEFAULTS);
  const size = Math.max(width, Math.abs(b.y - a.y) + Math.max(a.y, b.y));
  const targets: Pt[] = [...g.h.map((l) => ({ x: b.x, y: l.y })), ...g.v.map((l) => ({ x: l.x, y: b.y }))];
  for (const t of targets) {
    const far = extendRay(a, t, width, size);
    if (distToSegment(cursor.x, cursor.y, a, far) <= hitTolerance()) return { hit: "body" };
  }
  // Box edges.
  const c2 = { x: b.x, y: a.y };
  const c3 = { x: a.x, y: b.y };
  for (const [u, v] of [[a, c2], [c2, b], [b, c3], [c3, a]] as [Pt, Pt][]) {
    if (distToSegment(cursor.x, cursor.y, u, v) <= hitTolerance()) return { hit: "body" };
  }
  return null;
}

/** Fib wedge: apex p1, edges interpolated by retracement ratio about the
 *  horizontal through p1. */
/** Pitchfan: rays from p0 through the median point + mid ± half·coeff. */
function pitchfanHit(drawing: Drawing, pts: Pt[], cursor: Pt, width: number): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  const [p0, p1, p2] = pts;
  if (!p2) return null;
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const half = { x: (p2.x - p1.x) / 2, y: (p2.y - p1.y) / 2 };
  const big = width * 4;
  const targets: Pt[] = [mid];
  const levels = (drawing.style.levels ?? PITCHFORK_LEVEL_DEFAULTS).filter((l) => l.visible);
  for (const lvl of levels) {
    targets.push({ x: mid.x + half.x * lvl.coeff, y: mid.y + half.y * lvl.coeff });
    targets.push({ x: mid.x - half.x * lvl.coeff, y: mid.y - half.y * lvl.coeff });
  }
  for (const t of targets) {
    const dx = t.x - p0.x, dy = t.y - p0.y;
    const len = Math.hypot(dx, dy) || 1;
    const e = { x: p0.x + (dx / len) * big, y: p0.y + (dy / len) * big };
    if (distToSegment(cursor.x, cursor.y, p0, e) <= hitTolerance()) return { hit: "body" };
  }
  if (distToSegment(cursor.x, cursor.y, p1, p2) <= hitTolerance()) return { hit: "body" };
  return null;
}

/** Trend-based fib time: the anchors, the trend lines and every visible
 *  level line (kinds/fib-time.ts). */
function trendFibTimeHit(drawing: Drawing, pts: Pt[], cursor: Pt, tol: number, coords: Coords | null): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  const [a, b, c] = pts;
  if (distToSegment(cursor.x, cursor.y, a, b) <= tol) return { hit: "body" };
  if (c && distToSegment(cursor.x, cursor.y, b, c) <= tol) return { hit: "body" };
  const levels = (drawing.style.levels ?? TREND_FIB_TIME_LEVEL_DEFAULTS).filter((l) => l.visible);
  for (const l of trendFibTimeLevels(drawing, pts, coords, levels)) {
    if (Math.abs(cursor.x - l.x) <= Math.max(tol, (l.width ?? 1) / 2 + 2)) return { hit: "body" };
  }
  return null;
}

/** Gann squares: the anchors, then the box (levels / fans / arcs cover it). */
/** Gann square / Gann square fixed (#40): the level grid, the fan lines and
 *  the arcs (inside the box) are the body; inside the outermost arc (the
 *  arc fills) is a background hit while the fill is on, so a mouse press
 *  between the lines pans the chart. */
function gannSquareHit(drawing: Drawing, pts: Pt[], cursor: Pt): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  const f = gannFrame(drawing, pts);
  if (!f) return null;
  const s = drawing.style;
  for (const l of gannLevelLines(f, s.gannLevels ?? GANN_LEVEL_DEFAULTS)) {
    const tol = lineTol(s, l.width);
    if (nearV(cursor, l.x, f.start.y, f.end.y, tol) || nearH(cursor, l.y, f.start.x, f.end.x, tol)) return { hit: "body" };
  }
  for (const l of gannFanLines(f, s.gannFans ?? GANN_FAN_DEFAULTS)) {
    if (distToSegment(cursor.x, cursor.y, l.from, l.to) <= lineTol(s, l.width)) return { hit: "body" };
  }
  // Arcs: quarter ellipses around the start, half-axes r by r*k, clipped to the box.
  const b = gannBox(f);
  const k = f.dx !== 0 ? Math.abs(f.dy / f.dx) : 1;
  const dx = cursor.x - f.start.x;
  const dy = cursor.y - f.start.y;
  const arcs = gannArcs(f, s.gannArcs ?? GANN_ARC_DEFAULTS);
  const inBoxNear = (tol: number) => cursor.x >= b.left - tol && cursor.x <= b.right + tol && cursor.y >= b.top - tol && cursor.y <= b.bottom + tol;
  for (const a of arcs) {
    const tol = lineTol(s, a.width);
    if (inBoxNear(tol) && onEllipse(dx, dy, a.r, a.r * k, tol)) return { hit: "body" };
  }
  if (!filled(drawing) || arcs.length === 0 || !inBoxNear(0)) return null;
  const r = Math.max(...arcs.map((a) => a.r));
  return r > 0 && r * k > 0 && (dx / r) ** 2 + (dy / (r * k)) ** 2 <= 1 ? background() : null;
}

/** Gann box (#40): the price and time level lines and the fan lines are the
 *  body; between the outermost price levels (fill on) or time levels (time
 *  fill on) is a background hit, so a mouse press between the lines pans
 *  the chart. Anchors: the four corners. */
function gannBoxHit(drawing: Drawing, pts: Pt[], cursor: Pt, coords: Coords | null): HitResult | null {
  const h = endpointHit(bboxCorners(pts[0], pts[1]), cursor);
  if (h) return h;
  const s = drawing.style;
  const g = gannBoxGeom(drawing, pts, coords);
  const tol = strokeTolerance(s);
  if (g.h.some((l) => nearH(cursor, l.y, g.left, g.right, tol))) return { hit: "body" };
  if (g.v.some((l) => nearV(cursor, l.x, g.top, g.bottom, tol))) return { hit: "body" };
  if (g.fanLines.some(([p, q]) => distToSegment(cursor.x, cursor.y, p, q) <= tol)) return { hit: "body" };
  const ys = g.h.map((l) => l.y);
  const xs = g.v.map((l) => l.x);
  if (s.fillBackground !== false && ys.length >= 2 && inSpan(cursor, g.left, Math.min(...ys), g.right, Math.max(...ys))) return background();
  if (s.fillVertBackground !== false && xs.length >= 2 && inSpan(cursor, Math.min(...xs), g.top, Math.max(...xs), g.bottom)) return background();
  return null;
}

function wedgeHit(drawing: Drawing, pts: Pt[], cursor: Pt): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  const [p0, p1, p2raw] = pts;
  if (!p2raw) return null;
  const len1 = Math.hypot(p1.x - p0.x, p1.y - p0.y);
  if (len1 < 1e-6) return null;
  const a1 = Math.atan2(p1.y - p0.y, p1.x - p0.x);
  const a2 = Math.atan2(p2raw.y - p0.y, p2raw.x - p0.x);
  const p2 = { x: p0.x + Math.cos(a2) * len1, y: p0.y + Math.sin(a2) * len1 };
  if (distToSegment(cursor.x, cursor.y, p0, p1) <= hitTolerance()) return { hit: "body" };
  if (distToSegment(cursor.x, cursor.y, p0, p2) <= hitTolerance()) return { hit: "body" };
  // Level arcs: radius within tolerance of coeff·edge AND angle inside the sweep.
  let sweep = a2 - a1;
  while (sweep > Math.PI) sweep -= 2 * Math.PI;
  while (sweep < -Math.PI) sweep += 2 * Math.PI;
  const r = Math.hypot(cursor.x - p0.x, cursor.y - p0.y);
  let ang = Math.atan2(cursor.y - p0.y, cursor.x - p0.x) - a1;
  while (ang > Math.PI) ang -= 2 * Math.PI;
  while (ang < -Math.PI) ang += 2 * Math.PI;
  const inSweep = sweep >= 0 ? ang >= -0.05 && ang <= sweep + 0.05 : ang <= 0.05 && ang >= sweep - 0.05;
  if (inSweep) {
    const levels = (drawing.style.levels ?? FIB_WEDGE_LEVEL_DEFAULTS).filter((l) => l.visible);
    for (const lvl of levels) {
      if (Math.abs(r - len1 * lvl.coeff) <= hitTolerance()) return { hit: "body" };
    }
  }
  return null;
}

/** Fib speed-resistance arcs: concentric forward half-arcs at unit×ratio radii. */
function arcsHit(drawing: Drawing, pts: Pt[], cursor: Pt): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  const [c, edge] = pts;
  const unit = Math.hypot(edge.x - c.x, edge.y - c.y);
  if (unit < 1e-6) return null;
  // Geometry: half circles cut by the horizontal through p0, opening
  // toward p1's vertical side — the cursor must be on that side.
  const dir = edge.y >= c.y ? 1 : -1;
  if ((cursor.y - c.y) * dir < -hitTolerance()) return null;
  const dist = Math.hypot(cursor.x - c.x, cursor.y - c.y);
  const levels = (drawing.style.levels ?? SPEED_ARC_LEVEL_DEFAULTS).filter((l) => l.visible);
  for (const lvl of levels) {
    if (Math.abs(dist - unit * lvl.coeff) <= hitTolerance()) return { hit: "body" };
  }
  return null;
}


/** Pattern/Elliott family — the filled kinds also register a body hit anywhere
 *  inside the closed polygon. xabcd/cypher fill the two TRIANGLES (X-A-B and
 *  B-C-D), not the closed hull — hit-tested apart. */
const FILLED_PATTERN_KINDS = new Set<string>([
  "triangle-pattern",
]);

function labeledPolylineHit(drawing: Drawing, pts: Pt[], cursor: Pt): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  const tol = strokeTolerance(drawing.style);
  for (let i = 1; i < pts.length; i++) {
    if (distToSegment(cursor.x, cursor.y, pts[i - 1], pts[i]) <= tol) return { hit: "body" };
  }
  if (drawing.kind === "xabcd-pattern" || drawing.kind === "cypher-pattern") {
    if (!filled(drawing)) return null;
    if (pts.length >= 3 && pointInPolygon(cursor.x, cursor.y, [pts[0], pts[1], pts[2]])) return background();
    if (pts.length >= 5 && pointInPolygon(cursor.x, cursor.y, [pts[2], pts[3], pts[4]])) return background();
    return null;
  }
  if (FILLED_PATTERN_KINDS.has(drawing.kind) && filled(drawing) && pts.length >= 3 && pointInPolygon(cursor.x, cursor.y, pts)) {
    return background();
  }
  // A closed + filled polyline also hits on its closing side and inside.
  if (drawing.kind === "polyline" && drawing.closed === true && filled(drawing) && pts.length >= 2) {
    if (distToSegment(cursor.x, cursor.y, pts[pts.length - 1], pts[0]) <= tol) return { hit: "body" };
    if (pts.length >= 3 && pointInPolygon(cursor.x, cursor.y, pts)) return background();
  }
  return null;
}

/** Elliott waves: the anchors, then each shown label in the square of its
 *  circle, which grabs its point (a drag moves the point to the cursor), then
 *  the wave line only while it shows. */
function elliottHit(drawing: Drawing, pts: Pt[], cursor: Pt, selected: boolean): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  for (const l of elliottLabelLayout(drawing, pts, selected)) {
    if (inRect(cursor, l.cx - l.radius, l.cy - l.radius, l.cx + l.radius, l.cy + l.radius)) return { hit: "handle", handleIndex: l.index };
  }
  if (drawing.style.showWave === false) return null;
  const tol = strokeTolerance(drawing.style);
  for (let i = 1; i < pts.length; i++) {
    if (distToSegment(cursor.x, cursor.y, pts[i - 1], pts[i]) <= tol) return { hit: "body" };
  }
  return null;
}

/** Freehand stroke (brush/highlighter): the sampled path has many vertices, but
 *  only its two endpoints are draggable handles — the rest is body (the whole
 *  stroke moves together). Mirrors how the overlay renders freehand handles. */
function freehandHit(pts: Pt[], cursor: Pt, tol = hitTolerance()): HitResult | null {
  if (pts.length === 0) return null;
  const last = pts.length - 1;
  const end = endpointHit([pts[0], pts[last]], cursor);
  if (end?.hit === "handle") return { hit: "handle", handleIndex: end.handleIndex === 0 ? 0 : last };
  return polylineHit(pts, cursor, tol);
}

/* ---------- text annotations (the boxes as drawn: kinds/text-tools layouts) ---------- */

/** Price note: the line, then the price label box at P1
 *  (kinds/price-note.ts). */
function priceNoteHit(d: Drawing, pts: Pt[], cursor: Pt, coords: Coords | null | undefined): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  if (pts[1] && distToSegment(cursor.x, cursor.y, pts[0], pts[1]) <= hitTolerance()) return { hit: "body" };
  const pip = coords?.pipSize() ?? 0.01;
  const box = priceNoteLabel(d, pts, Math.max(0, Math.min(8, Math.round(-Math.log10(pip)))), coords)?.box;
  if (box && inBox(cursor, box)) return { hit: "body" };
  return null;
}


/** Regression trend: hit the base line or either deviation band, extended
 *  right when the drawing extends (recomputed from the bars via the shared
 *  helper so the hit region matches the rendered shape exactly). Falls back to
 *  the stored segment when there's no data. */
function regressionHit(d: Drawing, pts: Pt[], cursor: Pt, width: number, coords: Coords | null): HitResult | null {
  const lines = regressionScreenLines(d, coords, width);
  // Anchors sit on the base line.
  const h = endpointHit(lines ? lines.anchors : pts, cursor);
  if (h) return h;
  if (!lines) return lineHit(pts, cursor);
  const segs: ([Pt, Pt] | null)[] = [lines.center, lines.upper, lines.lower];
  for (const seg of segs) {
    if (seg && distToSegment(cursor.x, cursor.y, seg[0], seg[1]) <= hitTolerance()) {
      return { hit: "body" };
    }
  }
  return null;
}

/** Anchored VWAP: handle at the anchor + the actual computed curve and any
 *  visible ±σ band (recomputed via the shared helper). Falls back to a
 *  near-anchor ray before bars load. */
function vwapHit(d: Drawing, pts: Pt[], cursor: Pt, coords: Coords | null): HitResult | null {
  if (Math.hypot(pts[0].x - cursor.x, pts[0].y - cursor.y) <= handleHitRadius()) {
    return { hit: "handle", handleIndex: 0 };
  }
  const series = vwapScreenSeries(d, coords);
  if (series.line.length < 2) return horizontalRayHit(pts, cursor);
  const center = polylineHit(series.line, cursor);
  if (center) return center;
  for (const band of series.bands) {
    if (band.upper.length >= 2 && vwapBandLine(d.style, band.index, "upper").visible && polylineHit(band.upper, cursor)) return { hit: "body" };
    if (band.lower.length >= 2 && vwapBandLine(d.style, band.index, "lower").visible && polylineHit(band.lower, cursor)) return { hit: "body" };
  }
  return null;
}

/** Position forecast: endpoint handles + the quarter-ellipse vector (hit
 *  tests the ellipse; the source/target balloons stay grabbable through their
 *  anchor handles). */
function forecastHit(pts: Pt[], cursor: Pt, tol = hitTolerance()): HitResult | null {
  const h = endpointHit(pts, cursor);
  if (h) return h;
  return polylineHit(forecastArcSamples(pts[0], pts[1]), cursor, tol);
}

/** Flag marker: anchor handle at pts[0]; body covers the pole + the banner that
 *  flies up-and-right of it (matches renderFlagMark's box). */
function flagMarkHit(pts: Pt[], cursor: Pt): HitResult | null {
  const c = pts[0];
  if (Math.hypot(c.x - cursor.x, c.y - cursor.y) <= handleHitRadius()) return { hit: "handle", handleIndex: 0 };
  const POLE_H = 22, FLAG_W = 17;
  if (
    cursor.x >= c.x - hitTolerance() && cursor.x <= c.x + FLAG_W + hitTolerance() &&
    cursor.y >= c.y - POLE_H - hitTolerance() && cursor.y <= c.y + hitTolerance()
  ) {
    return { hit: "body" };
  }
  return null;
}

/** Ghost feed: per-vertex anchors + a per-leg segment test widened to the
 *  candle band (the synthetic candles ride each drift leg within roughly ± one
 *  frozen amplitude). Legacy feeds without frozen params render as a box and
 *  keep the bbox hit model. */
function ghostFeedHit(drawing: Drawing, pts: Pt[], cursor: Pt, coords: Coords | null): HitResult | null {
  if (!drawing.ghost) return rectangleHit(pts, cursor);
  const h = endpointHit(pts, cursor);
  if (h) return h;
  let band = hitTolerance();
  if (coords) {
    const y0 = coords.priceToY(drawing.points[0].price);
    const y1 = coords.priceToY(drawing.points[0].price + drawing.ghost.amplitude);
    if (y0 != null && y1 != null) band = Math.max(band, Math.abs(y1 - y0));
  }
  for (let i = 1; i < pts.length; i++) {
    if (distToSegment(cursor.x, cursor.y, pts[i - 1], pts[i]) <= band) return { hit: "body" };
  }
  return null;
}

/** Dispatch entry point — projected screen points + the pane size (width/
 *  height are needed by full-extent kinds like horizontal-line). */
export function hitTestKind(
  drawing: Drawing,
  pts: Pt[],
  cursor: Pt,
  width: number,
  height: number,
  coords: Coords | null,
  /** The drawing is selected (table: its row / column edges resize). */
  selected = false,
  /** Hit slop in px; default HIT_TOLERANCE (6, a mouse). A wider one (a
   *  finger) grows every handle, stroke and box by the difference; a
   *  narrower one is ignored. */
  tolerance?: number,
): HitResult | null {
  // Hit boxes build the same labels as the scene (price note / price label), so the hook sees the same context.
  const run = () => withLabelContext(coords, drawing, () => hitTestKindOf(drawing, pts, cursor, width, height, coords, selected));
  return tolerance == null ? run() : withHitTolerance(tolerance, run);
}

function hitTestKindOf(
  drawing: Drawing,
  pts: Pt[],
  cursor: Pt,
  width: number,
  height: number,
  coords: Coords | null,
  selected: boolean,
): HitResult | null {
  // Stroked-line kinds get a hit slop that scales with the drawing's width.
  const tol = strokeTolerance(drawing.style);
  const tool = toolOf(drawing.kind);
  if (tool) return tool.hit(drawing, pts, cursor, { w: width, h: height, coords, selected });
  switch (drawing.kind) {
    case "arrow-mark-up":
    case "arrow-mark-down":
    case "arrow-mark-left":
    case "arrow-mark-right":
      return arrowMarkHit(drawing, pts, cursor);
    case "font-icon":
      return glyphHitTest(pts, cursor);
    case "table": {
      // Corner anchors, then (selected) the row / column edges, then a cell
      // (body, with its index for the in-place editor).
      const l = tableLayout(drawing, pts[0]);
      const a = endpointHit(tableAnchors(l), cursor);
      if (a) return a;
      const r = tableHitCell(l, cursor, selected);
      if (!r) return null;
      return "edge" in r ? { hit: "handle", handleIndex: tableEdgeIndex(r.edge) } : { hit: "body", cell: r.cell };
    }
    case "image": {
      // Nothing is drawn (or hit) until the image is loaded.
      const b = imageBox(drawing, pts[0]);
      if (!b) return null;
      const a = endpointHit(imageAnchors(b), cursor);
      if (a) return a;
      return inRect(cursor, b.left, b.top, b.right, b.bottom) ? { hit: "body" } : null;
    }
    case "price-label": {
      const h = endpointHit(pts, cursor);
      if (h) return h;
      const b = priceLabelLayout(priceLabelText(drawing.points[0].price, coords), pts[0], drawing.style.fontSize ?? 14);
      return inBox(cursor, { left: b.x, top: b.y, width: b.w, height: b.h }) ? { hit: "body" } : null;
    }
    case "flag-mark":
      return flagMarkHit(pts, cursor);
    case "arrow-marker":
      return lineHit(pts, cursor, tol);
    case "position-forecast":
      return forecastHit(pts, cursor, tol);
    case "long-position":
    case "short-position":
      return grabbedWhenSelected(positionHit(drawing, pts, cursor, coords), selected);
    case "bar-pattern":
      return barsPatternHit(drawing, pts, cursor, coords, tol);
    case "ghost-feed":
      return ghostFeedHit(drawing, pts, cursor, coords);
    case "gann-box":
      return gannBoxHit(drawing, pts, cursor, coords);
    case "gann-fan":
      return gannFanHit(drawing, pts, cursor, width, height);
    case "fib-time-zone":
      return fibTimeZoneHit(drawing, pts, cursor, tol);
    case "fib-circles":
      return fibCirclesHit(drawing, pts, cursor);
    case "fib-speed-resistance-fan":
      return speedFanHit(drawing, pts, cursor, width, coords);
    case "pitchfan":
      return pitchfanHit(drawing, pts, cursor, width);
    case "fib-wedge":
      return wedgeHit(drawing, pts, cursor);
    case "trend-based-fib-time":
      return trendFibTimeHit(drawing, pts, cursor, tol, coords);
    case "gann-square-fixed":
    case "gann-square":
      return gannSquareHit(drawing, pts, cursor);
    case "fib-speed-resistance-arcs":
      return arcsHit(drawing, pts, cursor);
    case "fib-spiral":
      return sampledHit(spiralSamples(pts[0], pts[1], !!drawing.style.counterclockwise), pts, cursor, tol);
    case "text": {
      // Text: the box; with word wrap (selected) the right-middle anchor
      // (index 1) sets the wrap width.
      const l = textToolLayout(drawing, pts[0], coords);
      if (selected && drawing.style.wordWrap) {
        const h = endpointHit([pts[0], { x: l.box.left + l.box.width, y: l.box.top + l.box.height / 2 }], cursor);
        if (h && h.hit === "handle" && h.handleIndex === 1) return h;
      }
      return inBox(cursor, l.box) ? { hit: "body" } : null;
    }
    case "comment": {
      const h = endpointHit(pts, cursor);
      if (h) return h;
      return inBox(cursor, commentLayout(drawing, pts[0], coords).l.box) ? { hit: "body" } : null;
    }
    case "pin": {
      // Pin: the anchor (the marker tip, on the marker's bottom edge, so
      // a press on it missed the box half of the time), the marker, the
      // tooltip only while shown (hover / selection).
      const a = endpointHit(pts, cursor);
      if (a) return a;
      const t = pinLayout(drawing, pts[0], width, coords);
      const m = t.marker;
      if (inRect(cursor, m.left, m.top, m.right, m.bottom)) return { hit: "body" };
      if (selected && inBox(cursor, { left: t.left, top: t.top, width: t.width, height: t.height })) return { hit: "body" };
      return null;
    }
    case "signpost": {
      // The anchor (label point), the pole (3px), the plate, the label.
      if (!coords) return null;
      const g = signpostLayout(drawing, pts[0], coords, height);
      if (Math.hypot(g.anchor.x - cursor.x, g.anchor.y - cursor.y) <= handleHitRadius()) return { hit: "handle", handleIndex: 0 };
      if (distToSegment(cursor.x, cursor.y, { x: g.x, y: g.poleStart }, { x: g.x, y: g.poleEnd }) < 3 + hitSlopExtra()) return { hit: "body" };
      if (drawing.style.showImage && Math.hypot(cursor.x - g.x, cursor.y - g.plateY) <= 38 + hitSlopExtra()) return { hit: "body" };
      return inBox(cursor, g.l.box) ? { hit: "body" } : null;
    }
    case "note": {
      // Text note: the leader line or the label box around P1.
      const h = endpointHit(pts, cursor);
      if (h) return h;
      if (pts[1] && distToSegment(cursor.x, cursor.y, pts[0], pts[1]) <= hitTolerance()) return { hit: "body" };
      // The box as drawn (noteLayout): a hit inside it.
      if (pts[1] && inBox(cursor, noteLayout(drawing, drawing.style, pts[0], pts[1], coords).box)) return { hit: "body" };
      return null;
    }
    case "price-note":
      return priceNoteHit(drawing, pts, cursor, coords);
    case "callout": {
      // Callout: p0 (3px), the wrap anchor (index 1, while wrapping), the
      // box.
      const c = calloutLayout(drawing, pts[1], coords);
      if (Math.hypot(pts[0].x - cursor.x, pts[0].y - cursor.y) <= handleHitRadius()) return { hit: "handle", handleIndex: 0 };
      if (selected && c.wrap != null && Math.hypot(pts[1].x + c.wrap / 2 + 10 - cursor.x, pts[1].y - cursor.y) <= handleHitRadius()) return { hit: "handle", handleIndex: 1 };
      return inBox(cursor, { left: c.x, top: c.y, width: c.w, height: c.h }) ? { hit: "body" } : null;
    }
    case "regression-trend":
      return regressionHit(drawing, pts, cursor, width, coords);
    case "fixed-range-volume-profile": {
      const h = endpointHit(pts, cursor);
      if (h) return h;
      const box = fixedVpBox(drawing, pts, coords);
      if (!box) return null;
      return inRect(cursor, box.left, box.top, box.right, box.bottom) ? { hit: "body" } : null;
    }
    case "anchored-volume-profile": {
      const h = endpointHit([pts[0]], cursor);
      if (h) return h;
      const box = anchoredVpBox(drawing, pts, coords);
      if (!box) return null;
      return inRect(cursor, box.left, box.top, box.right, box.bottom) ? { hit: "body" } : null;
    }
    case "anchored-vwap":
      return vwapHit(drawing, pts, cursor, coords);
    case "elliott-impulse":
    case "elliott-correction":
    case "elliott-triangle":
    case "elliott-double-combo":
    case "elliott-triple-combo":
      return elliottHit(drawing, pts, cursor, selected);
    case "abcd-pattern":
    case "xabcd-pattern":
    case "cypher-pattern":
    case "head-and-shoulders":
    case "triangle-pattern":
    case "three-drives-pattern":
    case "polyline":
    case "path":
      return labeledPolylineHit(drawing, pts, cursor);
    case "brush":
    case "highlighter":
      return freehandHit(pts, cursor, tol);
    case "parallel-channel":
      return parallelChannelHit(drawing, pts, cursor, tol, width, height);
    case "disjoint-channel":
      return disjointChannelHit(drawing, pts, cursor, tol, width, height);
    case "flat-top-bottom":
      return channelHit(drawing, pts, cursor, tol, width, height);
    case "pitchfork":
    case "schiff-pitchfork":
    case "modified-schiff-pitchfork":
    case "inside-pitchfork":
      return pitchforkHit(drawing, pts, cursor, width, height);
    case "fib-channel":
      return fibChannelHit(drawing, pts, cursor, tol, width, height);
    case "trend-based-fib-extension":
    case "fib-retracement":
      return fibLevelsHit(drawing, pts, cursor, width, coords);
    case "price-range":
      return grabbedWhenSelected(priceRangeHit(drawing, pts, cursor, width), selected);
    case "date-range":
      return grabbedWhenSelected(dateRangeHit(drawing, pts, cursor, height), selected);
    case "date-and-price-range":
      return grabbedWhenSelected(dateAndPriceRangeHit(drawing, pts, cursor), selected);
  }
  return null;
}
