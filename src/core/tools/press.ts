/*
 * The press block: what the hit tests of the line-built tools share. The
 * anchors win over everything; then the lines, as drawn. `orDrawn` is for the
 * tools that draw more than their points say.
 */
import { bboxCorners, distToSegment, endpointHit, pointInPolygon, strokeTolerance, type HitResult, type Pt } from "../_shared";
import type { SceneItem } from "../scene/types";
import type { ToolDefinition } from "./definition";

export type Line = readonly [Pt, Pt];
export const BODY: HitResult = { hit: "body" };

type Hit = ToolDefinition["hit"];

/** `hit`, tried after the drawing's points as handles. */
export const afterAnchors = (hit: Hit): Hit => (d, pts, cursor, c) => endpointHit(pts, cursor) ?? hit(d, pts, cursor, c);

/** `hit`, tried after the four corners of the box between the first two points. */
export const afterCorners = (hit: Hit): Hit => (d, pts, cursor, c) => endpointHit(bboxCorners(pts[0], pts[1]), cursor) ?? hit(d, pts, cursor, c);

export const onLines = (lines: readonly Line[], cursor: Pt, tol: number): boolean =>
  lines.some(([a, b]) => distToSegment(cursor.x, cursor.y, a, b) <= tol);

/** The lines joining the points in turn. */
export const legs = (pts: readonly Pt[]): Line[] => pts.slice(1).map((p, i) => [pts[i], p]);

/** On a line of the scene, or inside one of its solid shapes (a polygon that is no background). Items marked `inert`
 *  are drawn but never grabbed. */
function onItem(item: SceneItem, cursor: Pt, tol: number, solid: boolean): boolean {
  if ("inert" in item && item.inert) return false;
  if (item.t === "line") return onLines([[item.a, item.b]], cursor, tol);
  if (item.t === "polyline") return onLines(legs(item.pts), cursor, tol);
  if (item.t === "polygon" && solid) return pointInPolygon(cursor.x, cursor.y, item.pts) || onLines(legs([...item.pts, item.pts[0]]), cursor, tol);
  return false;
}

/** `hit`, then whatever else the tool draws: its lines, and with `solid` the inside of its shapes too. A line wins over
 *  the background it lies on. */
export const orDrawn = (hit: Hit, scene: ToolDefinition["scene"], solid = false): Hit => (d, pts, cursor, c) => {
  const found = hit(d, pts, cursor, c);
  if (found && !(found.hit === "body" && found.background)) return found;
  const tol = strokeTolerance(d.style);
  const drawn = scene(d, pts, { ...c, selected: false, hovered: false }).some((item) => onItem(item, cursor, tol, solid));
  return drawn ? BODY : found;
};
