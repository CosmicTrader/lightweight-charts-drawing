/*
 * The press block: what the hit tests of the line-built tools share. The
 * anchors win over everything; then the lines, as drawn.
 */
import { bboxCorners, distToSegment, endpointHit, type HitResult, type Pt } from "../_shared";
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
