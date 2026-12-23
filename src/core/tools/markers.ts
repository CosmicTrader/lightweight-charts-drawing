/*
 * The marks: arrows, flag, price label, icon; and the bars drawn by hand, the
 * copied pattern and the ghost feed. Their scenes are in scene/markers.ts.
 */
import { hitTolerance, strokeTolerance, type HitResult, type Pt } from "../_shared";
import { BLUE } from "../defaults";
import { glyphHitTest } from "../kinds/_glyph";
import { arrowMarkBounds, arrowMarkTextBox } from "../kinds/arrow-mark";
import { barsPatternGeometry } from "../kinds/bars-pattern";
import { inBox, inRect, lineHit, rectangleHit } from "../kinds/hit-helpers";
import { priceLabelLayout, priceLabelText } from "../kinds/text-tools";
import { sceneArrowMark, sceneArrowMarker, sceneBarsPattern, sceneFlagMark, sceneFontIcon, sceneGhostFeed, scenePriceLabel } from "../scene/markers";
import type { Drawing } from "../types";
import type { HitContext, ToolDefinition } from "./definition";
import { afterAnchors, BODY, legs, onLines, orDrawn } from "./press";

const arrowMarkerScene: ToolDefinition["scene"] = (d, pts, { selected }) => sceneArrowMarker(pts, selected, d.style);

/** Arrow mark: its box, 19.5 px wide and 22 px along the arrow from the tip, and its text. */
const arrowMarkHit = (dir: Parameters<typeof arrowMarkBounds>[0]) => (d: Drawing, [tip]: Pt[], cursor: Pt): HitResult | null => {
  const b = arrowMarkBounds(dir, tip);
  const text = arrowMarkTextBox(d, tip);
  return inRect(cursor, b.left, b.top, b.right, b.bottom) || (text && inBox(cursor, text)) ? BODY : null;
};

/** Flag: the pole and the banner to its right, 17 by 22 px above the point. */
function flagHit(_d: Drawing, [foot]: Pt[], cursor: Pt): HitResult | null {
  const tol = hitTolerance();
  const x = cursor.x - foot.x;
  const y = cursor.y - foot.y;
  return x >= -tol && x <= 17 + tol && y >= -22 - tol && y <= tol ? BODY : null;
}

function priceLabelHit(d: Drawing, pts: Pt[], cursor: Pt, { coords }: HitContext): HitResult | null {
  const b = priceLabelLayout(priceLabelText(d.points[0].price, coords), pts[0], d.style.fontSize ?? 14);
  return inBox(cursor, { left: b.x, top: b.y, width: b.w, height: b.h }) ? BODY : null;
}

/** Copied bars: the bars as drawn (2 px wide), or the line in the line modes. Without a snapshot: the two vertical lines
 *  and the line joining the points. */
function barsHit(d: Drawing, pts: Pt[], cursor: Pt, { coords }: HitContext): HitResult | null {
  const tol = strokeTolerance(d.style);
  const g = barsPatternGeometry(d, pts, coords);
  if (!g) return pts.slice(0, 2).some((p) => Math.abs(cursor.x - p.x) <= tol) || onLines(legs(pts.slice(0, 2)), cursor, tol) ? BODY : null;
  if (g.lineMode) return onLines(legs(g.line), cursor, tol) ? BODY : null;
  return g.bars.some((b) => Math.abs(cursor.x - b.x) <= 1 + tol && cursor.y >= b.top - tol && cursor.y <= b.bottom + tol) ? BODY : null;
}

/** Ghost feed: its legs, as wide as the candles that ride on them (about one saved amplitude each way). */
function ghostHit(d: Drawing, pts: Pt[], cursor: Pt, { coords }: HitContext): HitResult | null {
  const base = d.points[0].price;
  const from = coords?.priceToY(base);
  const to = coords?.priceToY(base + (d.ghost?.amplitude ?? 0));
  const band = from != null && to != null ? Math.abs(to - from) : 0;
  return onLines(legs(pts), cursor, Math.max(hitTolerance(), band)) ? BODY : null;
}

export const MARKER_TOOLS = {
  "arrow-marker": {
    // Factory: blue (#1e53e5) body + text, 16px bold.
    spec: { kind: "arrow-marker", pointCount: 2, preview: "line", isBbox: false, defaults: { color: "#1e53e5", width: 2, textColor: "#1e53e5", fontSize: 16, bold: true } },
    scene: arrowMarkerScene,
    hit: orDrawn((d, pts, cursor) => lineHit(pts, cursor, strokeTolerance(d.style)), arrowMarkerScene, true),
  },
  "arrow-mark-up": {
    // Arrow marks: the arrow colour is also the text colour, font 14 (green
    // #089981 up, red #cc2f3c down).
    spec: { kind: "arrow-mark-up", pointCount: 1, preview: "none", isBbox: false, defaults: { color: "#089981", fontSize: 14 } },
    scene: (d, pts, { selected }) => sceneArrowMark(d, pts, selected, d.style, "up"),
    hit: afterAnchors(arrowMarkHit("up")),
  },
  "arrow-mark-down": {
    spec: { kind: "arrow-mark-down", pointCount: 1, preview: "none", isBbox: false, defaults: { color: "#cc2f3c", fontSize: 14 } },
    scene: (d, pts, { selected }) => sceneArrowMark(d, pts, selected, d.style, "down"),
    hit: afterAnchors(arrowMarkHit("down")),
  },
  "arrow-mark-left": {
    // Left / right: blue, for a mark that is neither a rise nor a fall.
    spec: { kind: "arrow-mark-left", pointCount: 1, preview: "none", isBbox: false, defaults: { color: BLUE, fontSize: 14 } },
    scene: (d, pts, { selected }) => sceneArrowMark(d, pts, selected, d.style, "left"),
    hit: afterAnchors(arrowMarkHit("left")),
  },
  "arrow-mark-right": {
    spec: { kind: "arrow-mark-right", pointCount: 1, preview: "none", isBbox: false, defaults: { color: BLUE, fontSize: 14 } },
    scene: (d, pts, { selected }) => sceneArrowMark(d, pts, selected, d.style, "right"),
    hit: afterAnchors(arrowMarkHit("right")),
  },
  "flag-mark": {
    // flag marker (single anchor; the flag flies above the point)
    spec: { kind: "flag-mark", pointCount: 1, preview: "none", isBbox: false, defaults: { color: "#2962ff" } },
    scene: (d, pts, { selected }) => sceneFlagMark(pts, selected, d.style),
    hit: afterAnchors(flagHit),
  },
  "price-label": {
    // Price label factory: bold 14px white on blue (#2962ff), blue border,
    // transparency 0.
    spec: { kind: "price-label", pointCount: 1, preview: "none", isBbox: false, defaults: { color: BLUE, textColor: "#ffffff", fontSize: 14, backgroundColor: BLUE, borderColor: BLUE, transparency: 0 } },
    scene: (d, pts, { coords, selected }) => scenePriceLabel(d, pts, selected, d.style, coords),
    hit: afterAnchors(priceLabelHit),
  },
  "font-icon": {
    // font-icon (emoji / sticker / icon glyph placed at one point)
    // Icon factory: size 72, colour blue #2962ff (font icons; emoji keep their
    // own colours).
    spec: { kind: "font-icon", pointCount: 1, preview: "none", isBbox: false, defaults: { fontSize: 72, color: BLUE } },
    scene: (d, pts, { selected }) => sceneFontIcon(d, pts, selected),
    hit: (_d, pts, cursor) => glyphHitTest(pts, cursor),
  },
  "bar-pattern": {
    // data-driven bbox kinds (sampled / synthesised candles inside the box)
    spec: { kind: "bar-pattern", pointCount: 2, preview: "rect", isBbox: true },
    scene: (d, pts, { coords, selected }) => sceneBarsPattern(d, pts, selected, d.style, coords),
    hit: afterAnchors(barsHit),
  },
  "ghost-feed": {
    // Factory: variance 50. Variable-length: every click after the first adds
    // another drift segment; finished like the polylines (re-click the last
    // vertex / double-click).
    spec: { kind: "ghost-feed", pointCount: 2, preview: "line", isBbox: false, variableLength: true, defaults: { variance: 50, transparency: 50 } },
    scene: (d, pts, { coords, selected }) => sceneGhostFeed(d, pts, selected, d.style, coords),
    hit: (d, pts, cursor, c) => (d.ghost ? afterAnchors(ghostHit)(d, pts, cursor, c) : rectangleHit(pts, cursor)),
  },
} satisfies Record<string, ToolDefinition>;
