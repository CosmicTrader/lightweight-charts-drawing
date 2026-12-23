/*
 * The two-point line tools, each one edge (edge.ts) with its own defaults:
 * trend line, ray, extended line, info line, arrow; and the trend angle, an
 * edge with its angle written beside it.
 */
import type { Pt } from "../_shared";
import { shortText } from "../numbers";
import { lineStatRows, statsBoxItems, TREND_ANGLE_ARC_R } from "../scene/lines";
import type { Scene } from "../scene/types";
import type { OverlaySpec } from "../specs";
import type { Drawing, DrawingStyle } from "../types";
import type { DrawContext, ToolDefinition } from "./definition";
import { edgeEnds, edgeHit, edgeScene, edgeStroke, solidRound, type Cap, type Extends } from "./edge";

const NONE: Extends = { left: false, right: false };
/** An extended line ends off the pane, so its ends need no cap. */
const roundUnlessExtended = (s: DrawingStyle, extended: boolean): Cap => (extended ? undefined : solidRound(s));

const LABEL = { width: 2, textColor: "#2962ff", fontSize: 14, horzLabelsAlign: "center", vertLabelsAlign: "bottom" } as const;

function line(
  spec: Pick<OverlaySpec, "kind" | "hotkey" | "defaults">,
  own: Extends = NONE,
  capOf: (s: DrawingStyle, extended: boolean) => Cap = roundUnlessExtended,
  styleOf: (s: DrawingStyle) => DrawingStyle = (s) => s,
): ToolDefinition {
  return {
    spec: { pointCount: 2, preview: "line", isBbox: false, ...spec },
    scene: (d, pts, c) => edgeScene(d, pts, c, own, capOf, styleOf(d.style)),
    hit: (d, pts, cursor, c) => edgeHit(d, pts, cursor, c, own),
  };
}

function trendAngleScene(d: Drawing, pts: Pt[], { w, h, coords, selected, hovered }: DrawContext): Scene {
  const s = d.style;
  const active = selected || hovered;
  const [a, b] = pts;
  const dx = b.x - a.x, dy = b.y - a.y;
  // The readout uses the angle frozen in screen space at placement / last
  // anchor drag (`angle`); older drawings use the live angle.
  const angleDeg = s.angle ?? (Math.atan2(-dy, dx) * 180) / Math.PI;
  const th = (angleDeg * Math.PI) / 180;
  const r = TREND_ANGLE_ARC_R;
  const end = { x: a.x + r * Math.cos(th), y: a.y - r * Math.sin(th) };
  // Canvas arc(0, 0, r, 0, -th, th > 0): upward (sweep 0) for a positive angle.
  const arcPath = `M ${a.x} ${a.y} L ${a.x + r} ${a.y} A ${r} ${r} 0 ${Math.abs(th) > Math.PI ? 1 : 0} ${th > 0 ? 0 : 1} ${end.x} ${end.y}`;
  const fs = s.fontSize ?? 12;
  const ends = edgeEnds(a, b, s, NONE, w, h);
  return [
    { t: "hit", a, b, width: 12 },
    edgeStroke(ends, s, solidRound(s)),
    ...(s.showMiddlePoint && active ? [{ t: "anchors" as const, pts: [{ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }] }] : []),
    { t: "path", d: arcPath, fill: "none", stroke: s.color, strokeWidth: 1, dash: "1 2", inert: true },
    {
      t: "text", x: a.x + r + 5 + fs / 3, y: a.y, text: `${shortText(Math.round(angleDeg * 100) / 100)}º`, size: fs,
      anchor: "start", baseline: "central", weight: s.bold ? 700 : 400, fontStyle: s.italic ? "italic" : "normal", fill: s.color, inert: true,
    },
    // Price / bars stats (factory off) at the second point (`statsPosition`
    // 2), on hover / selection / always.
    ...statsBoxItems(a, b, lineStatRows(d, a, b, s, coords, false), s.statsPosition ?? 2, active || !!s.showStats, w, h),
    ...(selected ? [{ t: "anchors" as const, pts }] : []),
  ];
}

export const LINE_TOOLS = {
  "trend-line": line({ kind: "trend-line", hotkey: "Alt + T", defaults: LABEL }),
  // The extension is in the defaults and in the tool: a saved drawing without the flags is extended too.
  ray: line({ kind: "ray", defaults: { ...LABEL, extendRight: true } }, { left: false, right: true }, () => undefined),
  "extended-line": line({ kind: "extended-line", defaults: { ...LABEL, extendLeft: true, extendRight: true } }, { left: true, right: true }, () => undefined),
  // The trend line whose identity is the stats box, every row on.
  "info-line": line({
    kind: "info-line",
    defaults: {
      ...LABEL,
      showStats: true,
      showPriceRange: true, showPercentPriceRange: true, showPipsPriceRange: true,
      showBarsRange: true, showDateTimeRange: true, showDistance: true, showAngle: true,
    },
  }, NONE, () => "round"),
  // The trend line with an arrow on its second point; saves from before the line-end rows keep that arrow.
  arrow: line(
    { kind: "arrow", defaults: { ...LABEL, leftEnd: 0, rightEnd: 1 } }, NONE, roundUnlessExtended,
    (s) => ({ ...s, leftEnd: s.leftEnd ?? 0, rightEnd: s.rightEnd ?? 1 }),
  ),
  "trend-angle": {
    spec: { kind: "trend-angle", pointCount: 2, preview: "line", isBbox: false, defaults: { width: 2, fontSize: 12 } },
    scene: trendAngleScene,
    hit: (d, pts, cursor, c) => edgeHit(d, pts, cursor, c, NONE),
  },
} satisfies Record<string, ToolDefinition>;
