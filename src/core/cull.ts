/*
 * Off-screen skip: whether a drawing can put anything inside a screen
 * rectangle, decided from its screen points before its scene is built.
 *
 * The runtime asks it for the pane (a drawing that cannot reach the pane is
 * neither built nor painted) and for a small box around the pointer (a drawing
 * that cannot reach the pointer is not hit-tested). Without it every frame
 * built and painted every drawing, off screen or not (bench/README.md).
 *
 * Conservative by design. Only the kinds in BOUNDED are ever skipped: their
 * drawing stays within their points' bounding box grown by
 *   - the box's own diagonal times the largest visible level coefficient (a fib
 *     level at 4.236, a circle whose radius is the distance between its points),
 *   - LABEL_MARGIN for labels, stats boxes and handles drawn beside the points,
 *   - the text's length times its font size, for a drawing with text.
 * Every other kind (lines and rays across the pane, time cycles, fans,
 * pitchforks, data-driven tools reaching the last bar, images, tables) and any
 * drawing extended to the pane edge or anchored to the screen is always kept.
 * test/cull.test.ts checks every BOUNDED kind: whenever it is skipped, its
 * scene draws nothing inside the rectangle.
 */
import type { Pt } from "./_shared";
import type { Drawing } from "./types";

/** Room for labels, stats boxes and handles beside a drawing's points, px. */
export const LABEL_MARGIN = 320;

/** Kinds whose drawing stays near their points (see the module comment). */
export const BOUNDED_KINDS: ReadonlySet<string> = new Set([
  "trend-line",
  "info-line",
  "trend-angle",
  "arrow",
  "arrow-marker",
  "arrow-mark-up",
  "arrow-mark-down",
  "arrow-mark-left",
  "arrow-mark-right",
  "price-label",
  "flag-mark",
  "rectangle",
  "rotated-rectangle",
  "circle",
  "ellipse",
  "triangle",
  "arc",
  "curve",
  "double-curve",
  "polyline",
  "path",
  "brush",
  "highlighter",
  "text",
  "note",
  "pin",
  "comment",
  "callout",
  "fib-retracement",
  "trend-based-fib-extension",
  "parallel-channel",
  "long-position",
  "short-position",
  "price-range",
  "date-range",
  "date-and-price-range",
  "abcd-pattern",
  "xabcd-pattern",
  "cypher-pattern",
  "head-and-shoulders",
  "triangle-pattern",
  "three-drives-pattern",
  "elliott-impulse",
  "elliott-correction",
  "elliott-triangle",
  "elliott-double-combo",
  "elliott-triple-combo",
]);

/** A screen rectangle, px: left, top, right, bottom. */
export type ScreenRect = { x0: number; y0: number; x1: number; y1: number };

/** False only when drawing `d` at screen points `pts` cannot draw inside `r`. */
export function mayReach(d: Drawing, pts: readonly Pt[], r: ScreenRect): boolean {
  if (!BOUNDED_KINDS.has(d.kind) || pts.length === 0) return true;
  const s = d.style;
  if (s.extendLeft || s.extendRight || (d as { anchored?: unknown }).anchored) return true;
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (const p of pts) {
    if (!Number.isFinite(p.x) || !Number.isFinite(p.y)) return true;
    if (p.x < x0) x0 = p.x;
    if (p.x > x1) x1 = p.x;
    if (p.y < y0) y0 = p.y;
    if (p.y > y1) y1 = p.y;
  }
  let reach = 1;
  for (const lvl of s.levels ?? []) if (lvl.visible !== false && Math.abs(lvl.coeff) > reach) reach = Math.abs(lvl.coeff);
  const text = typeof d.text === "string" ? d.text.length * (s.fontSize ?? 14) : 0;
  const m = Math.hypot(x1 - x0, y1 - y0) * reach + LABEL_MARGIN + text;
  return x1 + m >= r.x0 && x0 - m <= r.x1 && y1 + m >= r.y0 && y0 - m <= r.y1;
}
