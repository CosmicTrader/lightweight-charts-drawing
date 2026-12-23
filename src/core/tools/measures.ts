/*
 * The measuring tools: price range, date range, both; long and short position;
 * the forecast. Their scenes are in scene/ranges.ts and scene/positions.ts.
 */
import { bboxCorners, endpointHit, strokeTolerance, type HitResult, type Pt } from "../_shared";
import { BLUE, GRAY } from "../defaults";
import { forecastArcSamples } from "../kinds/data-series";
import { background, filled, grabbedWhenSelected, inSpan, lineTol, nearH, nearV, onOutline, polylineHit } from "../kinds/hit-helpers";
import { positionAnchors } from "../kinds/position";
import { sceneForecast, scenePosition } from "../scene/positions";
import { sceneDateAndPriceRange, sceneDateRange, scenePriceRange } from "../scene/ranges";
import type { Drawing } from "../types";
import type { HitContext, ToolDefinition } from "./definition";
import { afterAnchors, BODY } from "./press";

type Hit = ToolDefinition["hit"];

/** A box tool: its anchors, its lines, and its fill, which is a background hit until the tool is selected. */
const boxHit = (hit: Hit): Hit => (d, pts, cursor, c) => grabbedWhenSelected(afterAnchors(hit)(d, pts, cursor, c), c.selected);
const fillHit = (d: Drawing, cursor: Pt, left: number, top: number, right: number, bottom: number): HitResult | null =>
  filled(d) && inSpan(cursor, left, top, right, bottom) ? background() : null;

/** Price range: the two price lines (to the pane's edge when extended) and the distance line between them. */
function priceRangeHit(d: Drawing, [a, b]: Pt[], cursor: Pt, { w }: HitContext): HitResult | null {
  const left = d.style.extendLeft ? 0 : Math.min(a.x, b.x);
  const right = d.style.extendRight ? w : Math.max(a.x, b.x);
  const tol = strokeTolerance(d.style);
  if (nearH(cursor, a.y, left, right, tol) || nearH(cursor, b.y, left, right, tol)) return BODY;
  if (nearV(cursor, Math.round((a.x + b.x) / 2), a.y, b.y, tol)) return BODY;
  return fillHit(d, cursor, left, a.y, right, b.y);
}

/** Date range: the two time lines (to the pane's edge when extended) and the distance line between them. */
function dateRangeHit(d: Drawing, [a, b]: Pt[], cursor: Pt, { h }: HitContext): HitResult | null {
  const top = d.style.extendTop ? 0 : Math.min(a.y, b.y);
  const bottom = d.style.extendBottom ? h : Math.max(a.y, b.y);
  const tol = strokeTolerance(d.style);
  if (nearV(cursor, a.x, top, bottom, tol) || nearV(cursor, b.x, top, bottom, tol)) return BODY;
  if (nearH(cursor, Math.round((a.y + b.y) / 2), a.x, b.x, tol)) return BODY;
  return fillHit(d, cursor, a.x, top, b.x, bottom);
}

/** Date and price range: both distance lines, and the border when it is drawn. */
function bothRangesHit(d: Drawing, [a, b]: Pt[], cursor: Pt): HitResult | null {
  const s = d.style;
  const tol = strokeTolerance(s);
  if (nearH(cursor, Math.round((a.y + b.y) / 2), a.x, b.x, tol) || nearV(cursor, Math.round((a.x + b.x) / 2), a.y, b.y, tol)) return BODY;
  if (s.drawBorder && onOutline(cursor, bboxCorners(a, b), lineTol(s, s.borderWidth ?? 1))) return BODY;
  return fillHit(d, cursor, a.x, a.y, b.x, b.y);
}

/** Positions: the four anchors as drawn (0 entry, 1 close time, 2 stop, 3 target), the three price lines, the zones. */
function positionHit(d: Drawing, pts: Pt[], cursor: Pt, { coords }: HitContext): HitResult | null {
  const geo = d.points[0] && d.points[1] ? positionAnchors(d, pts, coords) : null;
  if (!geo) return null;
  const handle = endpointHit(geo.anchors, cursor);
  if (handle) return handle;
  const [a, b] = pts;
  const left = Math.min(a.x, b.x);
  const right = Math.max(a.x, b.x);
  const tol = strokeTolerance(d.style);
  if ([a.y, geo.yTarget, geo.yStop].some((y) => nearH(cursor, y, left, right, tol))) return BODY;
  return inSpan(cursor, left, geo.yTarget, left + Math.max(8, right - left), geo.yStop) ? background() : null;
}

export const MEASURE_TOOLS = {
  "price-range": {
    spec: { kind: "price-range", pointCount: 2, preview: "rect", isBbox: false, defaults: { width: 2, color: BLUE, fillBackground: true, backgroundColor: BLUE, transparency: 85, textColor: "#ffffff", fontSize: 12, customTextColor: BLUE, customTextSize: 12 } },
    scene: (d, pts, { w, h, coords, selected }) => scenePriceRange(d, pts, selected, w, h, d.style, coords),
    hit: boxHit(priceRangeHit),
  },
  "date-range": {
    spec: { kind: "date-range", pointCount: 2, preview: "rect", isBbox: false, defaults: { width: 2, color: BLUE, fillBackground: true, backgroundColor: BLUE, transparency: 85, textColor: "#ffffff", fontSize: 12, customTextColor: BLUE, customTextSize: 12 } },
    scene: (d, pts, { h, coords, selected }) => sceneDateRange(d, pts, selected, h, d.style, coords),
    hit: boxHit(dateRangeHit),
  },
  "date-and-price-range": {
    spec: { kind: "date-and-price-range", pointCount: 2, preview: "rect", isBbox: false, defaults: { width: 2, color: BLUE, fillBackground: true, backgroundColor: BLUE, transparency: 85, textColor: "#ffffff", fontSize: 12, customTextColor: BLUE, customTextSize: 12 } },
    scene: (d, pts, { h, coords, selected }) => sceneDateAndPriceRange(d, pts, selected, h, d.style, coords),
    hit: boxHit(bothRangesHit),
  },
  "long-position": {
    // Risk / reward factory style: lines #808080 1px, text white 12px,
    // stop #F23645 / target #089981 at 80 transparency, price labels on.
    spec: { kind: "long-position", pointCount: 1, preview: "none", isBbox: false, defaults: { color: GRAY, width: 1, textColor: "#ffffff", fontSize: 12, stopColor: "#f23645", stopTransparency: 80, targetColor: "#089981", targetTransparency: 80, showPriceLabels: true, accountSize: 1000, riskPercent: 25, lotSize: 1, riskDisplayMode: "percents", leverage: 10000, qtyPrecision: "default" } },
    scene: (d, pts, { coords, selected }) => scenePosition(d, pts, selected, "long", d.style, coords),
    hit: (d, pts, cursor, c) => grabbedWhenSelected(positionHit(d, pts, cursor, c), c.selected),
  },
  "short-position": {
    spec: { kind: "short-position", pointCount: 1, preview: "none", isBbox: false, defaults: { color: GRAY, width: 1, textColor: "#ffffff", fontSize: 12, stopColor: "#f23645", stopTransparency: 80, targetColor: "#089981", targetTransparency: 80, showPriceLabels: true, accountSize: 1000, riskPercent: 25, lotSize: 1, riskDisplayMode: "percents", leverage: 10000, qtyPrecision: "default" } },
    scene: (d, pts, { coords, selected }) => scenePosition(d, pts, selected, "short", d.style, coords),
    hit: (d, pts, cursor, c) => grabbedWhenSelected(positionHit(d, pts, cursor, c), c.selected),
  },
  "position-forecast": {
    // forecast: p0 = entry, p1 = target (vector + success/failure zones)
    // Factory: blue (#2962FF) line and balloons, white texts, green / red
    // status banners, transparency 10.
    spec: { kind: "position-forecast", pointCount: 2, preview: "line", isBbox: false, defaults: { width: 2, color: "#2962FF", transparency: 10, sourceTextColor: "#ffffff", sourceBackColor: "#2962FF", sourceStrokeColor: "#2962FF", targetTextColor: "#ffffff", targetBackColor: "#2962FF", targetStrokeColor: "#2962FF", successTextColor: "#ffffff", successBackground: "#4caf50", failureTextColor: "#ffffff", failureBackground: "#F23645" } },
    scene: (d, pts, { w, coords, selected }) => sceneForecast(d, pts, selected, w, d.style, coords),
    hit: afterAnchors((d, [a, b], cursor) => polylineHit(forecastArcSamples(a, b), cursor, strokeTolerance(d.style))),
  },
} satisfies Record<string, ToolDefinition>;
