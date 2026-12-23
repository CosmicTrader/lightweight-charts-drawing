/*
 * The scene of any drawing: its tool's definition (tools/) draws it. Used by
 * OpenTrader (SVG) and by this library's canvas runtime.
 */
import { HANDLE_RADIUS, type Pt } from "../_shared";
import { withLabelContext } from "../labels";
import type { Drawing } from "../types";
import { toolOf } from "../tools";
import type { DrawContext } from "../tools/definition";
import type { Scene, SceneItem } from "./types";

/** What a drawing's scene is built for (tools/definition.ts); not hovered unless said. */
export type SceneContext = Omit<DrawContext, "hovered"> & { hovered?: boolean };

/** Screen scene of drawing `d` at the screen points `pts`. Every label built
 *  for it reaches the host hook with `d.kind` / `d.id` (the placement preview
 *  has id "__preview__"). */
export function sceneOf(d: Drawing, pts: Pt[], c: SceneContext): Scene {
  return withLabelContext(c.coords, d, () => toolOf(d.kind)?.scene(d, pts, { ...c, hovered: !!c.hovered }) ?? []);
}

/** Locked-selection anchors: a padlock glyph on each anchor point in
 *  place of the grab handles (moved from OpenTrader renderLockedAnchors). */
export function sceneLockedAnchors(pts: Pt[], color: string): Scene {
  return pts.map((p): SceneItem => ({
    t: "group",
    inert: true,
    items: [
      { t: "circle", cx: p.x, cy: p.y, r: HANDLE_RADIUS + 3, fill: "#fff", stroke: color, strokeWidth: 1.5 },
      // padlock: shackle arc over a filled body
      { t: "path", d: `M ${p.x - 2} ${p.y - 0.5} v -1.5 a 2 2 0 0 1 4 0 v 1.5`, fill: "none", stroke: color, strokeWidth: 1.2 },
      { t: "rect", x: p.x - 3.2, y: p.y - 0.5, w: 6.4, h: 4.6, rx: 1, fill: color },
    ],
  }));
}
