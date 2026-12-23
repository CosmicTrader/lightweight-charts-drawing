/*
 * The Fibonacci tools: retracement, trend-based extension, channel, time zone,
 * trend-based time, circles, speed resistance fan and arcs, spiral, wedge.
 * Their scenes are in scene/fib.ts.
 */
import { distToSegment, endpointHit, hitTolerance, strokeTolerance, type HitResult, type Pt } from "../_shared";
import {
  FIB_CIRCLE_LEVEL_DEFAULTS, FIB_LEVEL_DEFAULTS, FIB_TIMEZONE_LEVEL_DEFAULTS, FIB_TREND_LINE_DEFAULT, FIB_WEDGE_LEVEL_DEFAULTS, GRAY, SKY,
  SPEED_ARC_LEVEL_DEFAULTS, SPEED_FAN_GRID_DEFAULT, SPEED_FAN_LEVEL_DEFAULTS, TREND_FIB_TIME_LEVEL_DEFAULTS, TREND_FIB_TIME_TREND_DEFAULT,
} from "../defaults";
import { FIB_CIRCLE_LEGACY_LEVELS, fibLevelGeom } from "../kinds/fib-levels";
import { trendFibTimeLevels } from "../kinds/fib-time";
import { background, filled, inBand, inSpan, lineTol, nearH, onEllipse, sampledHit } from "../kinds/hit-helpers";
import { spiralSamples } from "../kinds/samples";
import { extendRay, speedFanGeometry } from "../kinds/speed-fan";
import {
  sceneFib, sceneFibChannel, sceneFibCircles, sceneFibExtension, sceneFibSpeedArcs, sceneFibSpeedFan, sceneFibSpiral, sceneFibTimeZone, sceneFibWedge,
  sceneTrendBasedFibTime,
} from "../scene/fib";
import { activeLevels, levelWidth } from "../scene/levels";
import type { Drawing } from "../types";
import type { HitContext, ToolDefinition } from "./definition";
import { edgeEnds } from "./edge";

type Line = readonly [Pt, Pt];
const BODY: HitResult = { hit: "body" };
const onLines = (lines: readonly Line[], cursor: Pt, tol: number) => lines.some(([a, b]) => distToSegment(cursor.x, cursor.y, a, b) <= tol);

/** The trend line through the anchors, by its own width, while it is on. */
function onTrendLine(d: Drawing, lines: readonly Line[], cursor: Pt): boolean {
  const line = d.style.fibTrendLine ?? FIB_TREND_LINE_DEFAULT;
  return line.visible && onLines(lines, cursor, lineTol(d.style, line.width));
}

/** Retracement and extension: the level lines and the trend line; with the fill on, between the outermost levels is a
 *  background hit, so a press between the lines pans the chart. */
function levelsHit(d: Drawing, pts: Pt[], cursor: Pt, { w, coords }: HitContext): HitResult | null {
  const handle = endpointHit(pts, cursor);
  if (handle) return handle;
  const s = d.style;
  const g = fibLevelGeom(d, pts, w, coords);
  if (!g) return null;
  const levels = activeLevels(s, FIB_LEVEL_DEFAULTS).map((l) => ({ y: g.yOf(l.coeff), tol: lineTol(s, levelWidth(l, s)) }));
  if (levels.some((l) => nearH(cursor, l.y, g.left, g.right, l.tol))) return BODY;
  const legs: Line[] = d.kind === "trend-based-fib-extension" ? [[pts[0], pts[1]], [pts[1], pts[2]]] : [[pts[0], pts[1]]];
  if (onTrendLine(d, legs, cursor)) return BODY;
  if (!filled(d) || levels.length < 2) return null;
  const ys = levels.map((l) => l.y);
  return inSpan(cursor, g.left, Math.min(...ys), g.right, Math.max(...ys)) ? background() : null;
}

/** Channel: level k is the first line moved by k of the way to the third point; the band between the outermost levels
 *  is a background hit. */
function channelHit(d: Drawing, pts: Pt[], cursor: Pt, { w, h }: HitContext): HitResult | null {
  const handle = endpointHit(pts, cursor);
  if (handle) return handle;
  const [a, b, c] = pts;
  const s = d.style;
  const tol = strokeTolerance(s);
  if (!c) return onLines([[a, b]], cursor, tol) ? BODY : null;
  const n = { x: c.x - a.x, y: c.y - a.y };
  const coeffs = activeLevels(s, FIB_LEVEL_DEFAULTS).map((l) => l.coeff);
  if (!coeffs.length) return null;
  const lines = coeffs.map((k): Line => {
    const { l, r } = edgeEnds({ x: a.x + n.x * k, y: a.y + n.y * k }, { x: b.x + n.x * k, y: b.y + n.y * k }, s, { left: false, right: false }, w, h);
    return [l, r];
  });
  if (onLines(lines, cursor, tol)) return BODY;
  if (s.fillBackground === false) return null;
  return inBand(cursor, a, b, n, coeffs[0], coeffs[coeffs.length - 1], !!s.extendLeft, !!s.extendRight) ? background() : null;
}

/** On one of the vertical level lines. */
const onVerticals = (lines: readonly { x: number; width?: number }[], cursor: Pt, tol: number) =>
  lines.some((l) => Math.abs(cursor.x - l.x) <= Math.max(tol, (l.width ?? 1) / 2 + 2));

/** Time zone: a vertical line per level, in units of the bars between the points, and the line joining them. */
function timeZoneHit(d: Drawing, pts: Pt[], cursor: Pt): HitResult | null {
  const handle = endpointHit(pts, cursor);
  if (handle) return handle;
  const [a, b] = pts;
  const tol = strokeTolerance(d.style);
  const lines = activeLevels(d.style, FIB_TIMEZONE_LEVEL_DEFAULTS).map((l) => ({ x: a.x + (b.x - a.x) * l.coeff, width: l.width }));
  return onVerticals(lines, cursor, tol) || onLines([[a, b]], cursor, tol) ? BODY : null;
}

/** Trend-based time: the trend lines and a vertical line per level. */
function trendTimeHit(d: Drawing, pts: Pt[], cursor: Pt, { coords }: HitContext): HitResult | null {
  const handle = endpointHit(pts, cursor);
  if (handle) return handle;
  const [a, b, c] = pts;
  const tol = strokeTolerance(d.style);
  if (onLines(c ? [[a, b], [b, c]] : [[a, b]], cursor, tol)) return BODY;
  const levels = activeLevels(d.style, TREND_FIB_TIME_LEVEL_DEFAULTS);
  return onVerticals(trendFibTimeLevels(d, pts, coords, levels), cursor, tol) ? BODY : null;
}

/** Circles: the rings and the trend line; inside the outermost ring is a background hit. Saved before format 2: fixed
 *  rings around the first point, no fill. */
function circlesHit(d: Drawing, pts: Pt[], cursor: Pt): HitResult | null {
  const handle = endpointHit(pts, cursor);
  if (handle) return handle;
  const s = d.style;
  const [a, b] = pts;
  if (d.fmt !== 2) {
    const r = Math.hypot(b.x - a.x, b.y - a.y);
    const dist = Math.hypot(cursor.x - a.x, cursor.y - a.y);
    const ring = FIB_CIRCLE_LEGACY_LEVELS.some((k) => Math.abs(dist - r * k) <= strokeTolerance(s));
    return ring || onLines([[a, b]], cursor, hitTolerance()) ? BODY : null;
  }
  // Ellipses around the middle of the two points, their half-axes times the level.
  const hx = Math.abs(b.x - a.x) / 2;
  const hy = Math.abs(b.y - a.y) / 2;
  const dx = cursor.x - (a.x + b.x) / 2;
  const dy = cursor.y - (a.y + b.y) / 2;
  const levels = activeLevels(s, FIB_CIRCLE_LEVEL_DEFAULTS);
  if (levels.some((l) => onEllipse(dx, dy, hx * l.coeff, hy * l.coeff, lineTol(s, levelWidth(l, s))))) return BODY;
  if (onTrendLine(d, [[a, b]], cursor)) return BODY;
  if (!filled(d) || !levels.length) return null;
  const k = levels[levels.length - 1].coeff;
  return hx * k > 0 && hy * k > 0 && (dx / (hx * k)) ** 2 + (dy / (hy * k)) ** 2 <= 1 ? background() : null;
}

/** Speed resistance fan: the rays through every price and time level, and the box's edges. */
function fanHit(d: Drawing, pts: Pt[], cursor: Pt, { w, coords }: HitContext): HitResult | null {
  const handle = endpointHit(pts, cursor);
  if (handle) return handle;
  const [a, b] = pts;
  const g = speedFanGeometry(d, pts, coords, SPEED_FAN_LEVEL_DEFAULTS);
  const size = Math.max(w, Math.abs(b.y - a.y) + Math.max(a.y, b.y));
  const targets: Pt[] = [...g.h.map((l) => ({ x: b.x, y: l.y })), ...g.v.map((l) => ({ x: l.x, y: b.y }))];
  const across = { x: b.x, y: a.y };
  const down = { x: a.x, y: b.y };
  const lines: Line[] = [...targets.map((t): Line => [a, extendRay(a, t, w, size)]), [a, across], [across, b], [b, down], [down, a]];
  return onLines(lines, cursor, hitTolerance()) ? BODY : null;
}

/** Speed resistance arcs: half circles around the first point, on the second point's side of it. */
function arcsHit(d: Drawing, pts: Pt[], cursor: Pt): HitResult | null {
  const handle = endpointHit(pts, cursor);
  if (handle) return handle;
  const [c, edge] = pts;
  const unit = Math.hypot(edge.x - c.x, edge.y - c.y);
  if (unit < 1e-6 || (cursor.y - c.y) * (edge.y >= c.y ? 1 : -1) < -hitTolerance()) return null;
  const dist = Math.hypot(cursor.x - c.x, cursor.y - c.y);
  return activeLevels(d.style, SPEED_ARC_LEVEL_DEFAULTS).some((l) => Math.abs(dist - unit * l.coeff) <= hitTolerance()) ? BODY : null;
}

/** An angle brought into -PI..PI. */
function turn(angle: number): number {
  let a = angle;
  while (a > Math.PI) a -= 2 * Math.PI;
  while (a < -Math.PI) a += 2 * Math.PI;
  return a;
}

/** Wedge: its two edges, as long as the first, and the level arcs between them. */
function wedgeHit(d: Drawing, pts: Pt[], cursor: Pt): HitResult | null {
  const handle = endpointHit(pts, cursor);
  if (handle) return handle;
  const [o, p, q] = pts;
  const len = Math.hypot(p.x - o.x, p.y - o.y);
  if (!q || len < 1e-6) return null;
  const from = Math.atan2(p.y - o.y, p.x - o.x);
  const to = Math.atan2(q.y - o.y, q.x - o.x);
  if (onLines([[o, p], [o, { x: o.x + Math.cos(to) * len, y: o.y + Math.sin(to) * len }]], cursor, hitTolerance())) return BODY;
  const sweep = turn(to - from);
  const at = turn(Math.atan2(cursor.y - o.y, cursor.x - o.x) - from) * (sweep >= 0 ? 1 : -1);
  if (at < -0.05 || at > Math.abs(sweep) + 0.05) return null;
  const r = Math.hypot(cursor.x - o.x, cursor.y - o.y);
  return activeLevels(d.style, FIB_WEDGE_LEVEL_DEFAULTS).some((l) => Math.abs(r - len * l.coeff) <= hitTolerance()) ? BODY : null;
}

export const FIB_TOOLS = {
  "fib-retracement": {
    spec: { kind: "fib-retracement", pointCount: 2, preview: "line", isBbox: false, hotkey: "Alt + F", defaults: { width: 2, levels: FIB_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
    scene: (d, pts, { w, coords, selected }) => sceneFib(d, pts, selected, w, d.style, coords),
    hit: levelsHit,
  },
  "trend-based-fib-extension": {
    spec: { kind: "trend-based-fib-extension", pointCount: 3, preview: "line", isBbox: false, defaults: { width: 2, levels: FIB_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
    scene: (d, pts, { w, coords, selected }) => sceneFibExtension(d, pts, selected, w, d.style, coords),
    hit: levelsHit,
  },
  "fib-channel": {
    spec: { kind: "fib-channel", pointCount: 3, preview: "line", isBbox: false, defaults: { width: 2, levels: FIB_LEVEL_DEFAULTS, fillBackground: true, transparency: 80, showPrices: true, showCoeffs: true, fibLevelsAsPercents: false, labelFontSize: 12, horzLabelsAlign: "left", vertLabelsAlign: "middle" } },
    scene: (d, pts, { w, h, coords, selected }) => sceneFibChannel(d, pts, selected, d.style, coords, w, h),
    hit: channelHit,
  },
  "trend-based-fib-time": {
    spec: { kind: "trend-based-fib-time", pointCount: 3, preview: "line", isBbox: false, defaults: { width: 2, levels: TREND_FIB_TIME_LEVEL_DEFAULTS, fibTrendLine: TREND_FIB_TIME_TREND_DEFAULT, fillBackground: true, transparency: 80, showLabels: true, horzLabelsAlign: "right", vertLabelsAlign: "bottom" } },
    scene: (d, pts, { h, coords, selected }) => sceneTrendBasedFibTime(d, pts, selected, h, d.style, coords),
    hit: trendTimeHit,
  },
  "fib-time-zone": {
    spec: { kind: "fib-time-zone", pointCount: 2, preview: "line", isBbox: false, defaults: { width: 2, levels: FIB_TIMEZONE_LEVEL_DEFAULTS, fillBackground: false, transparency: 80, showLabels: true, horzLabelsAlign: "right", vertLabelsAlign: "bottom" } },
    scene: (d, pts, { h, selected }) => sceneFibTimeZone(pts, selected, h, d.style),
    hit: timeZoneHit,
  },
  "fib-circles": {
    spec: { kind: "fib-circles", pointCount: 2, preview: "line", isBbox: false, defaults: { color: GRAY, width: 2, levels: FIB_CIRCLE_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
    scene: (d, pts, { selected }) => sceneFibCircles(d, pts, selected, d.style),
    hit: circlesHit,
  },
  "fib-speed-resistance-fan": {
    spec: { kind: "fib-speed-resistance-fan", pointCount: 2, preview: "line", isBbox: false, defaults: { width: 2, levels: SPEED_FAN_LEVEL_DEFAULTS, vLevels: SPEED_FAN_LEVEL_DEFAULTS, fillBackground: true, transparency: 80, showLeftLabels: true, showRightLabels: true, showTopLabels: true, showBottomLabels: true, reverse: false, fanGrid: SPEED_FAN_GRID_DEFAULT } },
    scene: (d, pts, { w, h, coords, selected }) => sceneFibSpeedFan(d, pts, selected, w, h, d.style, coords),
    hit: fanHit,
  },
  "fib-speed-resistance-arcs": {
    spec: { kind: "fib-speed-resistance-arcs", pointCount: 2, preview: "line", isBbox: false, defaults: { width: 2, levels: SPEED_ARC_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
    scene: (d, pts, { selected }) => sceneFibSpeedArcs(pts, selected, d.style),
    hit: arcsHit,
  },
  "fib-spiral": {
    spec: { kind: "fib-spiral", pointCount: 2, preview: "line", isBbox: false, defaults: { color: SKY, width: 2 } },
    scene: (d, pts, { w, h, selected }) => sceneFibSpiral(pts, selected, w, h, d.style),
    hit: (d, pts, cursor) => sampledHit(spiralSamples(pts[0], pts[1], !!d.style.counterclockwise), pts, cursor, strokeTolerance(d.style)),
  },
  "fib-wedge": {
    spec: { kind: "fib-wedge", pointCount: 3, preview: "line", isBbox: false, defaults: { width: 2, levels: FIB_WEDGE_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
    scene: (d, pts, { selected }) => sceneFibWedge(pts, selected, d.style),
    hit: wedgeHit,
  },
} satisfies Record<string, ToolDefinition>;
