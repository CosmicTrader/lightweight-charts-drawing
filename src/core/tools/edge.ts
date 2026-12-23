/*
 * The edge: a segment between two points, with everything a line can carry.
 * `edgeStroke` is the stroke with its extension and end arrows, for a tool
 * made of several lines (channels); `edgeScene` and `edgeHit` are a whole tool
 * that is one line (trend line, ray, info line...), with the label, the stats
 * box, the middle point and the anchors.
 */
import { dashFor, distToSegment, endpointHit, strokeTolerance, type HitResult, type Pt } from "../_shared";
import type { Coords } from "../coords";
import { extendSeg } from "../scene/levels";
import { endArrowItems, lineStatRows, statsBoxItems, trendLabelCutPoly, trendLabelStyle } from "../scene/lines";
import { channelLabelItems } from "../scene/text";
import type { Scene, SceneItem } from "../scene/types";
import type { Drawing, DrawingStyle } from "../types";
import type { DrawContext, HitContext } from "./definition";

/** Which ends run on past the points when the style does not say. */
export type Extends = { left: boolean; right: boolean };
export type Cap = "round" | "butt" | undefined;

/** Round ends on a solid line; dashes keep square ones. */
export const solidRound = (s: DrawingStyle): Cap => ((s.lineStyle ?? "solid") === "solid" ? "round" : "butt");

/** The drawn ends of segment a-b: past its points on the extended sides, to beyond the pane. */
export function edgeEnds(a: Pt, b: Pt, s: DrawingStyle, own: Extends, w: number, h: number): { l: Pt; r: Pt; extended: boolean } {
  const left = s.extendLeft ?? own.left;
  const right = s.extendRight ?? own.right;
  return { ...extendSeg(a, b, left, right, (w + h) * 2), extended: left || right };
}

/** The stroke of an edge between its drawn ends, in the drawing's own line style. */
export function edgeStroke(ends: { l: Pt; r: Pt }, s: DrawingStyle, cap?: Cap, clip?: string): SceneItem {
  return { t: "line", a: ends.l, b: ends.r, stroke: s.color, strokeWidth: s.width, dash: dashFor(s), cap, clip };
}

/** The arrows the style puts on the points of edge a-b. */
export function edgeArrows(a: Pt, b: Pt, s: DrawingStyle): SceneItem[] {
  return [...(s.leftEnd === 1 ? endArrowItems(b, a, s) : []), ...(s.rightEnd === 1 ? endArrowItems(a, b, s) : [])];
}

/** Decorations shared by trend line / ray / extended line / info line: end
 *  arrows, middle point, on-line text, stats box (all by style flags;
 *  geometry from the anchors a, b, not the extended ends). */
function lineDecorationItems(d: Drawing, a: Pt, b: Pt, s: DrawingStyle, w: number, h: number, coords: Coords | null, active: boolean, clip?: string): SceneItem[] {
  if (!d.points[0] || !d.points[1]) return [];
  const statRows = lineStatRows(d, a, b, s, coords, true);
  // Factory `statsPosition`: info line 1 (middle), trend line / ray /
  // extended line 2 (p1).
  const statsPos = s.statsPosition ?? (d.kind === "info-line" ? 1 : 2);
  const showBadge = active || !!s.showStats;
  const items: SceneItem[] = [{
    t: "group",
    clip,
    items: edgeArrows(a, b, s),
  }];
  // The middle point is an anchor-style marker, shown only while the line
  // is hovered / selected.
  if (s.showMiddlePoint && active) items.push({ t: "anchors", pts: [{ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }] });
  items.push(...channelLabelItems(a, b, a, b, trendLabelStyle(s), (s.fontSize ?? 14) / 3));
  items.push(...statsBoxItems(a, b, statRows, statsPos, showBadge, w, h));
  return items;
}

/** A tool that is one edge. The pointer target is a-b; the canvas host tests the whole stroke (`edgeHit`). */
export function edgeScene(d: Drawing, pts: Pt[], c: DrawContext, own: Extends, capOf: (s: DrawingStyle, extended: boolean) => Cap, s: DrawingStyle = d.style): Scene {
  const [a, b] = pts;
  const cutPoly = trendLabelCutPoly(a, b, s);
  const clip = cutPoly?.length ? "cut" : undefined;
  const ends = edgeEnds(a, b, s, own, c.w, c.h);
  return [
    { t: "hit", a, b, width: 12 },
    ...(clip ? [{ t: "clip" as const, name: clip, polys: [cutPoly!] }] : []),
    edgeStroke(ends, s, capOf(s, ends.extended), clip),
    ...lineDecorationItems(d, a, b, s, c.w, c.h, c.coords, c.selected || c.hovered, clip),
    ...(c.selected ? [{ t: "anchors" as const, pts }] : []),
  ];
}

/** A press on an edge: its points, then anywhere on the stroke as drawn, the extension included. */
export function edgeHit(d: Drawing, pts: Pt[], cursor: Pt, c: HitContext, own: Extends): HitResult | null {
  const handle = endpointHit(pts, cursor);
  if (handle) return handle;
  const { l, r } = edgeEnds(pts[0], pts[1], d.style, own, c.w, c.h);
  return distToSegment(cursor.x, cursor.y, l, r) <= strokeTolerance(d.style) ? { hit: "body" } : null;
}
