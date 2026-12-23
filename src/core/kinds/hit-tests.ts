/*
 * What a press hits: one drawing (`hitTestKind`, through its tool's definition
 * in tools/) or the topmost of many (`pickTopmostHit`). Pure TS.
 *
 * The hit tests read the slop through hitTolerance() / handleHitRadius() /
 * hitSlopExtra() (../_shared.ts), so `tolerance` (a touch press) widens every
 * one at once.
 */
import { withHitTolerance, type HitResult, type Pt } from "../_shared";
import type { Coords } from "../coords";
import { withLabelContext } from "../labels";
import { toolOf } from "../tools";
import type { Drawing } from "../types";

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
  const run = () => withLabelContext(coords, drawing, () => toolOf(drawing.kind)?.hit(drawing, pts, cursor, { w: width, h: height, coords, selected }) ?? null);
  return tolerance == null ? run() : withHitTolerance(tolerance, run);
}
