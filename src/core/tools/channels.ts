/*
 * The channels: parallel, disjoint, flat top / bottom. Their scenes are in
 * scene/channels.ts, the two plain ones drawn with the edge block.
 */
import { distToSegment, endpointHit, strokeTolerance, type HitResult, type Pt } from "../_shared";
import { BLUE, PARALLEL_CHANNEL_LEVEL_DEFAULTS } from "../defaults";
import { background, inBand } from "../kinds/hit-helpers";
import { disjointChannelAnchors, parallelChannelAnchors, sceneDisjointChannel, sceneFlatTopBottom, sceneParallelChannel } from "../scene/channels";
import type { Drawing } from "../types";
import type { HitContext, ToolDefinition } from "./definition";
import { edgeEnds } from "./edge";

/** A press on the channel's anchors, else on any of its lines, with the extend flags. */
function linesHit(d: Drawing, anchors: Pt[], lines: [Pt, Pt][], cursor: Pt, { w, h }: HitContext): HitResult | null {
  const handle = endpointHit(anchors, cursor);
  if (handle) return handle;
  const tol = strokeTolerance(d.style);
  const on = lines.some(([a, b]) => {
    const { l, r } = edgeEnds(a, b, d.style, { left: false, right: false }, w, h);
    return distToSegment(cursor.x, cursor.y, l, r) <= tol;
  });
  return on ? { hit: "body" } : null;
}

/** Parallel channel: its visible level lines; with the fill on, the band from the first to the last is a background
 *  hit. */
function parallelHit(d: Drawing, pts: Pt[], cursor: Pt, c: HitContext): HitResult | null {
  const [a, b] = pts;
  const s = d.style;
  const { anchors, dy } = parallelChannelAnchors(pts);
  const levels = (s.levels ?? PARALLEL_CHANNEL_LEVEL_DEFAULTS).filter((l) => l.visible);
  const lines = levels.map(({ coeff }): [Pt, Pt] => [{ x: a.x, y: a.y + dy * coeff }, { x: b.x, y: b.y + dy * coeff }]);
  const hit = linesHit(d, anchors, lines, cursor, c);
  if (hit || !levels.length || s.fillBackground === false) return hit;
  const inside = inBand(cursor, a, b, { x: 0, y: dy }, levels[0].coeff, levels[levels.length - 1].coeff, !!s.extendLeft, !!s.extendRight);
  return inside ? background() : null;
}

/** Disjoint channel: both lines; no background hit. */
function disjointHit(d: Drawing, pts: Pt[], cursor: Pt, c: HitContext): HitResult | null {
  const { anchors, P, A } = disjointChannelAnchors(pts);
  return linesHit(d, anchors, [[pts[0], pts[1]], [A, P]], cursor, c);
}

/** Flat top / bottom: the sloped line and the flat one at the third point's price; no background hit. */
function flatHit(d: Drawing, pts: Pt[], cursor: Pt, c: HitContext): HitResult | null {
  const [a, b, p] = pts;
  return linesHit(d, pts, [[a, b], [{ x: a.x, y: p.y }, { x: b.x, y: p.y }]], cursor, c);
}

export const CHANNEL_TOOLS = {
  "parallel-channel": {
    // Label factory: blue (#2962ff) text, 14px, left, bottom.
    spec: { kind: "parallel-channel", pointCount: 3, preview: "line", isBbox: false, defaults: { width: 2, levels: PARALLEL_CHANNEL_LEVEL_DEFAULTS, fillBackground: true, transparency: 80, textColor: BLUE, fontSize: 14, horzLabelsAlign: "left", vertLabelsAlign: "bottom" } },
    scene: (d, pts, { w, h, selected }) => sceneParallelChannel(pts, selected, d.style, w, h),
    hit: parallelHit,
  },
  "disjoint-channel": {
    // Label factory: text in the line colour, 14px, left, bottom.
    // Factory: fill in the line colour at 0.2, prices off (12px, line
    // colour), no line ends, no extend.
    spec: { kind: "disjoint-channel", pointCount: 3, preview: "line", isBbox: false, defaults: { color: "#089981", width: 2, fillBackground: true, backgroundColor: "#089981", transparency: 80, textColor: "#089981", fontSize: 14, horzLabelsAlign: "left", vertLabelsAlign: "bottom", showPrices: false, priceLabelTextColor: "#089981", priceLabelFontSize: 12, leftEnd: 0, rightEnd: 0 } },
    scene: (d, pts, { w, h, coords, selected }) => sceneDisjointChannel(d, pts, selected, d.style, w, h, coords),
    hit: disjointHit,
  },
  "flat-top-bottom": {
    spec: { kind: "flat-top-bottom", pointCount: 3, preview: "line", isBbox: false, defaults: { color: "#ff9800", width: 2, fillBackground: true, backgroundColor: "#ff9800", transparency: 80, textColor: "#ff9800", fontSize: 14, horzLabelsAlign: "left", vertLabelsAlign: "bottom", showPrices: false, priceLabelTextColor: "#ff9800", priceLabelFontSize: 12, leftEnd: 0, rightEnd: 0 } },
    scene: (d, pts, { w, h, coords, selected }) => sceneFlatTopBottom(d, pts, selected, d.style, w, h, coords),
    hit: flatHit,
  },
} satisfies Record<string, ToolDefinition>;
