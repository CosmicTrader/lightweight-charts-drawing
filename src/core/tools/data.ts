/*
 * The tools worked out from the bars: regression trend, anchored VWAP, the two
 * volume profiles. Their scenes are in scene/data.ts.
 */
import { endpointHit, handleHitRadius, hitTolerance, type HitResult, type Pt } from "../_shared";
import { REGRESSION_LINE_DEFAULTS, VWAP_BAND_DEFAULTS } from "../defaults";
import { anchoredVpBox, fixedVpBox, regressionScreenLines, vwapBandLine, vwapScreenSeries } from "../kinds/data-series";
import { inRect, lineHit } from "../kinds/hit-helpers";
import { sceneAnchoredVolumeProfile, sceneAnchoredVwap, sceneFixedRangeVolumeProfile, sceneRegressionTrend } from "../scene/data";
import type { Drawing } from "../types";
import type { HitContext, ToolDefinition } from "./definition";
import { afterAnchors, BODY, legs, onLines } from "./press";

/** Regression trend: the base line and the two deviation lines, worked out from the bars as the scene does, with the
 *  anchors on the base line. Without bars: the stored segment. */
function regressionHit(d: Drawing, pts: Pt[], cursor: Pt, { w, coords }: HitContext): HitResult | null {
  const lines = regressionScreenLines(d, coords, w);
  if (!lines) return lineHit(pts, cursor);
  const drawn = [lines.center, lines.upper, lines.lower].filter((l) => l != null);
  return endpointHit(lines.anchors, cursor) ?? (onLines(drawn, cursor, hitTolerance()) ? BODY : null);
}

/** Anchored VWAP: the curve and every band line that shows. Before the bars load: a ray to the right of the anchor. */
function vwapHit(d: Drawing, [anchor]: Pt[], cursor: Pt, { coords }: HitContext): HitResult | null {
  const tol = hitTolerance();
  const { line, bands } = vwapScreenSeries(d, coords);
  if (line.length < 2) return cursor.x >= anchor.x - handleHitRadius() && Math.abs(cursor.y - anchor.y) <= tol ? BODY : null;
  const shown = bands.flatMap((b) => (["upper", "lower"] as const).filter((side) => vwapBandLine(d.style, b.index, side).visible).map((side) => b[side]));
  return [line, ...shown].some((curve) => onLines(legs(curve), cursor, tol)) ? BODY : null;
}

/** Volume profiles: the whole box the profile fills. */
const profileHit = (boxOf: typeof fixedVpBox): ToolDefinition["hit"] => afterAnchors((d, pts, cursor, { coords }) => {
  const box = boxOf(d, pts, coords);
  return box && inRect(cursor, box.left, box.top, box.right, box.bottom) ? BODY : null;
});

export const DATA_TOOLS = {
  "regression-trend": {
    // data-driven (computed over the chart's bars in the selected range).
    // Regression trend: base ± dev·σ study with "Upper/Lower Deviation" inputs
    // (+2/−2), channel fills, an "Extend Lines" toggle (right only) and the
    // Pearson's R label (`showPearsons`).
    // Factory styles: up / down lines #2962FF 2px solid, base line #F23645
    // 1px dashed, fills at transparency 70.
    spec: { kind: "regression-trend", pointCount: 2, preview: "line", isBbox: false, defaults: { upperDeviation: 2, lowerDeviation: -2, useUpperDeviation: true, useLowerDeviation: true, regressionSource: "close", showPearsons: true, fillBackground: true, transparency: 70, regressionLines: REGRESSION_LINE_DEFAULTS } },
    scene: (d, pts, { w, coords, selected }) => sceneRegressionTrend(d, pts, selected, w, d.style, coords),
    hit: regressionHit,
  },
  "anchored-vwap": {
    // fillBackground defined (off) so the Settings Background checkbox shows —
    // the renderer's band-interior fill gates on it.
    // Anchored VWAP factory: VWAP #1e88e5 1px; band fill #4caf50 at
    // transparency 95 between the upper and lower band #1, on.
    spec: { kind: "anchored-vwap", pointCount: 1, preview: "none", isBbox: false, defaults: { color: "#1e88e5", width: 1, vwapSource: "hlc3", levels: VWAP_BAND_DEFAULTS, fillBackground: true, backgroundColor: "#4caf50", transparency: 95 } },
    scene: (d, pts, { w, coords, selected }) => sceneAnchoredVwap(d, pts, selected, w, d.style, coords),
    hit: afterAnchors(vwapHit),
  },
  "fixed-range-volume-profile": {
    spec: { kind: "fixed-range-volume-profile", pointCount: 2, preview: "rect", isBbox: true },
    scene: (d, pts, { coords, selected }) => sceneFixedRangeVolumeProfile(d, pts, selected, coords),
    hit: profileHit(fixedVpBox),
  },
  "anchored-volume-profile": {
    spec: { kind: "anchored-volume-profile", pointCount: 1, preview: "none", isBbox: false },
    scene: (d, pts, { coords, selected }) => sceneAnchoredVolumeProfile(d, pts, selected, coords),
    hit: profileHit(anchoredVpBox),
  },
} satisfies Record<string, ToolDefinition>;
