/*
 * The one-point lines that run to the pane's edges: horizontal line and ray,
 * vertical line, cross line.
 */
import { dashFor, endpointHit, handleHitRadius, strokeTolerance, type HitResult, type Pt } from "../_shared";
import { textLayout } from "../kinds/text-layout";
import { cutOf, hLineTextLayout, hRayTextLayout, lineLabelCutPoly, SQUARE_ANCHORS } from "../scene/lines";
import { textLayoutItems } from "../scene/text";
import type { Scene, SceneItem } from "../scene/types";
import type { Drawing } from "../types";
import type { DrawContext, ToolDefinition } from "./definition";

/** Where along the pane the anchor of a line across it sits. */
const ANCHOR_AT = 0.9;

const hit = (a: Pt, b: Pt): SceneItem => ({ t: "hit", a, b, width: 12 });

function horizontalLineScene(d: Drawing, pts: Pt[], { w, selected }: DrawContext): Scene {
  const s = d.style;
  const a = pts[0];
  const label = hLineTextLayout(a.y, w, s);
  const cut = cutOf("cut", lineLabelCutPoly(label, s.vertLabelsAlign ?? "middle"));
  return [
    hit({ x: 0, y: a.y }, { x: w, y: a.y }),
    ...cut.items,
    { t: "line", a: { x: 0, y: a.y }, b: { x: w, y: a.y }, stroke: s.color, strokeWidth: s.width, dash: dashFor(s), clip: cut.clip },
    ...(label ? [textLayoutItems(label, s.textColor ?? s.color, s.bold, s.italic)] : []),
    // Horizontal line: the anchor sits at 90% of the pane width.
    ...(selected ? [{ t: "anchors" as const, pts: [{ x: ANCHOR_AT * w, y: a.y }], squares: SQUARE_ANCHORS.single }] : []),
  ];
}

function verticalLineScene(d: Drawing, pts: Pt[], { h, selected }: DrawContext): Scene {
  const s = d.style;
  const a = pts[0];
  // Vertical line, vertical orientation (factory): the text box is turned
  // −90° (reads bottom to top) around a point on the line at the pane height
  // (Top), half height (Middle) or 0 (Bottom); box horizontal align Left /
  // Center / Right for Top / Middle / Bottom, vertical align Bottom / Middle /
  // Top for Left / Center / Right. Factory 14px, centre / middle; Middle cuts
  // the line.
  const vert = s.vertLabelsAlign ?? "middle";
  const horz = s.horzLabelsAlign ?? "center";
  const horizontal = s.textOrientation === "horizontal";
  const y = vert === "top" ? h : vert === "middle" ? h / 2 : 0;
  // Horizontal orientation: the box is not turned, 5px from the line
  // (Left = box left of the line, Right = right of it), Top = above the
  // pane bottom, Bottom = below the pane top; the line is cut behind any
  // text.
  const label = !s.text
    ? null
    : horizontal
      ? textLayout({
          x: a.x, y, text: s.text, fs: s.fontSize ?? 14, bold: s.bold, italic: s.italic,
          horz: horz === "left" ? "right" : horz === "right" ? "left" : "center",
          vert: vert === "top" ? "bottom" : vert === "bottom" ? "top" : "middle",
          offsetX: 5,
        })
      : textLayout({
          x: a.x, y, text: s.text, fs: s.fontSize ?? 14, bold: s.bold, italic: s.italic,
          horz: vert === "top" ? "left" : vert === "middle" ? "center" : "right",
          vert: horz === "left" ? "bottom" : horz === "right" ? "top" : "middle",
          angle: -Math.PI / 2,
        });
  // Label cut: horizontal = any text; vertical = the Vertical setting (not
  // the turned box).
  const cut = cutOf("cut", horizontal ? (label && s.text?.trim() ? label.poly : null) : lineLabelCutPoly(label, vert));
  return [
    hit({ x: a.x, y: 0 }, { x: a.x, y: h }),
    ...cut.items,
    { t: "line", a: { x: a.x, y: 0 }, b: { x: a.x, y: h }, stroke: s.color, strokeWidth: s.width, dash: dashFor(s), clip: cut.clip },
    ...(label ? [textLayoutItems(label, s.textColor ?? s.color, s.bold, s.italic)] : []),
    // Vertical line: the anchor sits at 90% of the pane height.
    ...(selected ? [{ t: "anchors" as const, pts: [{ x: a.x, y: ANCHOR_AT * h }], squares: SQUARE_ANCHORS.single }] : []),
  ];
}

function crossLineScene(d: Drawing, pts: Pt[], { w, h, selected }: DrawContext): Scene {
  const s = d.style;
  const a = pts[0];
  const dash = dashFor(s);
  return [
    hit({ x: 0, y: a.y }, { x: w, y: a.y }),
    hit({ x: a.x, y: 0 }, { x: a.x, y: h }),
    { t: "line", a: { x: 0, y: a.y }, b: { x: w, y: a.y }, stroke: s.color, strokeWidth: s.width, dash },
    { t: "line", a: { x: a.x, y: 0 }, b: { x: a.x, y: h }, stroke: s.color, strokeWidth: s.width, dash },
    ...(selected ? [{ t: "anchors" as const, pts: [a] }] : []),
  ];
}

function horizontalRayScene(d: Drawing, pts: Pt[], { w, selected }: DrawContext): Scene {
  const s = d.style;
  const a = pts[0];
  const label = hRayTextLayout(a, w, s);
  const cut = cutOf("cut", lineLabelCutPoly(label, s.vertLabelsAlign ?? "top"));
  return [
    hit(a, { x: w, y: a.y }),
    ...cut.items,
    { t: "line", a, b: { x: w, y: a.y }, stroke: s.color, strokeWidth: s.width, dash: dashFor(s), clip: cut.clip },
    ...(label ? [textLayoutItems(label, s.textColor ?? s.color, s.bold, s.italic)] : []),
    ...(selected ? [{ t: "anchors" as const, pts: [a] }] : []),
  ];
}

/** A press on the tool's anchor, or on one of its lines. */
const press = (anchor: Pt, cursor: Pt, onLine: boolean): HitResult | null => endpointHit([anchor], cursor) ?? (onLine ? { hit: "body" } : null);

export const PANE_LINE_TOOLS = {
  "horizontal-line": {
    spec: { kind: "horizontal-line", pointCount: 1, preview: "none", isBbox: false, hotkey: "Alt + H", defaults: { width: 2, textColor: "#2962ff", showPriceLabels: true } },
    scene: horizontalLineScene,
    hit: (d, [a], c, { w }) => press({ x: ANCHOR_AT * w, y: a.y }, c, Math.abs(c.y - a.y) <= strokeTolerance(d.style)),
  },
  "horizontal-ray": {
    spec: { kind: "horizontal-ray", pointCount: 1, preview: "none", isBbox: false, hotkey: "Alt + J", defaults: { width: 2, showPriceLabels: true } },
    scene: horizontalRayScene,
    // Only from the anchor to the right, where the ray is.
    hit: (d, [a], c) => press(a, c, c.x >= a.x - handleHitRadius() && Math.abs(c.y - a.y) <= strokeTolerance(d.style)),
  },
  "vertical-line": {
    spec: { kind: "vertical-line", pointCount: 1, preview: "none", isBbox: false, hotkey: "Alt + V", defaults: { width: 2, textColor: "#2962ff", showTime: true, extendLine: true } },
    scene: verticalLineScene,
    hit: (d, [a], c, { h }) => press({ x: a.x, y: ANCHOR_AT * h }, c, Math.abs(c.x - a.x) <= strokeTolerance(d.style)),
  },
  "cross-line": {
    spec: { kind: "cross-line", pointCount: 1, preview: "none", isBbox: false, hotkey: "Alt + C", defaults: { width: 2, textColor: "#ffffff", showPriceLabels: true, showTime: true } },
    scene: crossLineScene,
    hit: (d, [a], c) => press(a, c, Math.min(Math.abs(c.y - a.y), Math.abs(c.x - a.x)) <= strokeTolerance(d.style)),
  },
} satisfies Record<string, ToolDefinition>;
