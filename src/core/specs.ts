/*
 * Per-kind specs for the SVG overlay: click-count, preview style, and
 * whether the kind uses the bbox-corner-remap drag pattern (rectangle,
 * circle, date-and-price-range) instead of the per-point drag pattern.
 *
 * Full DrawingSpec (defaults/floatingToolbar/settingsTabs) lands later
 * when the SelectedToolbar + SettingsDialog ports happen.
 */
import { CHANNEL_TOOLS } from "./tools/channels";
import { LINE_TOOLS } from "./tools/lines";
import { PANE_LINE_TOOLS } from "./tools/pane-lines";
import { SHAPE_TOOLS } from "./tools/shapes";
import {
  GRAY, ORANGE, MINTY, SKY, BLUE,
  DEEP_PURPLE, FIB_LEVEL_DEFAULTS, PITCHFORK_LEVEL_DEFAULTS, GANN_FAN_LEVEL_DEFAULTS, FIB_WEDGE_LEVEL_DEFAULTS,
  SPEED_FAN_LEVEL_DEFAULTS, TREND_FIB_TIME_LEVEL_DEFAULTS, TREND_FIB_TIME_TREND_DEFAULT, GANN_LEVEL_DEFAULTS, GANN_FAN_DEFAULTS,
  GANN_ARC_DEFAULTS, SPEED_FAN_GRID_DEFAULT, FIB_TIMEZONE_LEVEL_DEFAULTS, VWAP_BAND_DEFAULTS, SPEED_ARC_LEVEL_DEFAULTS,
  FIB_CIRCLE_LEVEL_DEFAULTS, GANN_BOX_LEVEL_DEFAULTS, REGRESSION_LINE_DEFAULTS, PITCHFAN_LEVEL_DEFAULTS,
} from "./defaults";
import { DEFAULT_STYLE, type DrawingKind, type DrawingStyle } from "./types";

export { volumeProfileDefaults, volumeProfileStyle } from "./defaults";

export type PreviewKind = "none" | "line" | "rect";

export type OverlaySpec = {
  kind: DrawingKind;
  /** Clicks needed to place the drawing. 1–3 for the geometric kinds; 4 for
   *  double-curve; 3–7 for the pattern/Elliott polylines. */
  pointCount: number;
  /** Rubber-band shown while placing. 1-point and 3-point kinds use
   *  "none"; trend-line / arrow use "line"; all bbox kinds use "rect". */
  preview: PreviewKind;
  /** Bbox-style 4-handle remap on drag (otherwise per-point drag). */
  isBbox: boolean;
  /** Freehand tools (path/polyline/brush/highlighter): clicks keep appending
   *  vertices and the user double-clicks to finalize, rather than auto-
   *  finalizing once `pointCount` points are placed. `pointCount` is the
   *  minimum needed to commit. */
  variableLength?: boolean;
  /** Freehand tools (brush/highlighter): the path is drawn while the mouse
   *  button is held — sampled from pointer-move and committed on button-up —
   *  rather than placed point-by-point. */
  freehand?: boolean;
  /** Text-family kinds: opens the inline text editor on placement and on
   *  double-click, writing the typed string to the drawing's `text` field. */
  textEditable?: boolean;
  hotkey?: string;
  /** Per-tool style overrides on top of DEFAULT_STYLE, applied at creation and
   *  in the placement preview (see `defaultStyleFor`): the tool's factory
   *  defaults. Tools without an entry use DEFAULT_STYLE unchanged. */
  defaults?: Partial<DrawingStyle>;
};

export const OVERLAY_SPECS: Record<DrawingKind, OverlaySpec> = {
  // 1-point
  "horizontal-line": PANE_LINE_TOOLS["horizontal-line"].spec,
  "horizontal-ray": PANE_LINE_TOOLS["horizontal-ray"].spec,
  "vertical-line": PANE_LINE_TOOLS["vertical-line"].spec,
  "cross-line": PANE_LINE_TOOLS["cross-line"].spec,
  // Factory: blue (#1e53e5) body + text, 16px bold.
  "arrow-marker": { kind: "arrow-marker", pointCount: 2, preview: "line", isBbox: false, defaults: { color: "#1e53e5", width: 2, textColor: "#1e53e5", fontSize: 16, bold: true } },
  // Arrow marks: the arrow colour is also the text colour, font 14 (green
  // #089981 up, red #cc2f3c down).
  "arrow-mark-up": { kind: "arrow-mark-up", pointCount: 1, preview: "none", isBbox: false, defaults: { color: "#089981", fontSize: 14 } },
  "arrow-mark-down": { kind: "arrow-mark-down", pointCount: 1, preview: "none", isBbox: false, defaults: { color: "#cc2f3c", fontSize: 14 } },
  // Left / right: blue, for a mark that is neither a rise nor a fall.
  "arrow-mark-left": { kind: "arrow-mark-left", pointCount: 1, preview: "none", isBbox: false, defaults: { color: BLUE, fontSize: 14 } },
  "arrow-mark-right": { kind: "arrow-mark-right", pointCount: 1, preview: "none", isBbox: false, defaults: { color: BLUE, fontSize: 14 } },
  // Price label factory: bold 14px white on blue (#2962ff), blue border,
  // transparency 0.
  "price-label": { kind: "price-label", pointCount: 1, preview: "none", isBbox: false, defaults: { color: BLUE, textColor: "#ffffff", fontSize: 14, backgroundColor: BLUE, borderColor: BLUE, transparency: 0 } },
  // flag marker (single anchor; the flag flies above the point)
  "flag-mark": { kind: "flag-mark", pointCount: 1, preview: "none", isBbox: false, defaults: { color: "#2962ff" } },
  // 2-point
  "trend-line": LINE_TOOLS["trend-line"].spec,
  ray: LINE_TOOLS.ray.spec,
  "extended-line": LINE_TOOLS["extended-line"].spec,
  "info-line": LINE_TOOLS["info-line"].spec,
  "trend-angle": LINE_TOOLS["trend-angle"].spec,
  // Risk / reward factory style: lines #808080 1px, text white 12px,
  // stop #F23645 / target #089981 at 80 transparency, price labels on.
  "long-position": { kind: "long-position", pointCount: 1, preview: "none", isBbox: false, defaults: { color: GRAY, width: 1, textColor: "#ffffff", fontSize: 12, stopColor: "#f23645", stopTransparency: 80, targetColor: "#089981", targetTransparency: 80, showPriceLabels: true, accountSize: 1000, riskPercent: 25, lotSize: 1, riskDisplayMode: "percents", leverage: 10000, qtyPrecision: "default" } },
  "short-position": { kind: "short-position", pointCount: 1, preview: "none", isBbox: false, defaults: { color: GRAY, width: 1, textColor: "#ffffff", fontSize: 12, stopColor: "#f23645", stopTransparency: 80, targetColor: "#089981", targetTransparency: 80, showPriceLabels: true, accountSize: 1000, riskPercent: 25, lotSize: 1, riskDisplayMode: "percents", leverage: 10000, qtyPrecision: "default" } },
  "gann-fan": { kind: "gann-fan", pointCount: 2, preview: "line", isBbox: false, defaults: { width: 2, levels: GANN_FAN_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
  // Factory: price and time levels alike, all four label sides on, both
  // backgrounds on at 80, angles off (#9C9C9C).
  "gann-box": { kind: "gann-box", pointCount: 2, preview: "rect", isBbox: true, defaults: { color: "rgba(21, 56, 153, 0.8)", width: 2, lineStyle: "solid", levels: GANN_BOX_LEVEL_DEFAULTS, vLevels: GANN_BOX_LEVEL_DEFAULTS, showLeftLabels: true, showRightLabels: true, showTopLabels: true, showBottomLabels: true, fillBackground: true, transparency: 80, fillVertBackground: true, vertTransparency: 80, fans: { visible: false, color: "#9C9C9C" }, reverse: false } },
  // Factory: fills default OFF (unlike the retracement family).
  // Fib time zone labels: on, right / bottom.
  "fib-time-zone": { kind: "fib-time-zone", pointCount: 2, preview: "line", isBbox: false, defaults: { width: 2, levels: FIB_TIMEZONE_LEVEL_DEFAULTS, fillBackground: false, transparency: 80, showLabels: true, horzLabelsAlign: "right", vertLabelsAlign: "bottom" } },
  "fib-circles": { kind: "fib-circles", pointCount: 2, preview: "line", isBbox: false, defaults: { color: GRAY, width: 2, levels: FIB_CIRCLE_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
  "fib-speed-resistance-fan": { kind: "fib-speed-resistance-fan", pointCount: 2, preview: "line", isBbox: false, defaults: { width: 2, levels: SPEED_FAN_LEVEL_DEFAULTS, vLevels: SPEED_FAN_LEVEL_DEFAULTS, fillBackground: true, transparency: 80, showLeftLabels: true, showRightLabels: true, showTopLabels: true, showBottomLabels: true, reverse: false, fanGrid: SPEED_FAN_GRID_DEFAULT } },
  "fib-speed-resistance-arcs": { kind: "fib-speed-resistance-arcs", pointCount: 2, preview: "line", isBbox: false, defaults: { width: 2, levels: SPEED_ARC_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
  // Factory: cyan (#00bcd4), 2px.
  "fib-spiral": { kind: "fib-spiral", pointCount: 2, preview: "line", isBbox: false, defaults: { color: SKY, width: 2 } },
  // Trend-based fib time (3 clicks), Gann square fixed / Gann square (2
  // clicks), Sector = projection (3 clicks, wedge model, one level).
  "trend-based-fib-time": { kind: "trend-based-fib-time", pointCount: 3, preview: "line", isBbox: false, defaults: { width: 2, levels: TREND_FIB_TIME_LEVEL_DEFAULTS, fibTrendLine: TREND_FIB_TIME_TREND_DEFAULT, fillBackground: true, transparency: 80, showLabels: true, horzLabelsAlign: "right", vertLabelsAlign: "bottom" } },
  "gann-square-fixed": { kind: "gann-square-fixed", pointCount: 2, preview: "line", isBbox: false, defaults: { width: 2, gannLevels: GANN_LEVEL_DEFAULTS, gannFans: GANN_FAN_DEFAULTS, gannArcs: GANN_ARC_DEFAULTS, fillBackground: true, transparency: 80, reverse: false } },
  "gann-square": { kind: "gann-square", pointCount: 2, preview: "line", isBbox: false, defaults: { width: 2, gannLevels: GANN_LEVEL_DEFAULTS, gannFans: GANN_FAN_DEFAULTS, gannArcs: GANN_ARC_DEFAULTS, fillBackground: true, transparency: 80, reverse: false, showLabels: true, labelFontSize: 12 } },
  sector: SHAPE_TOOLS.sector.spec,
  "fib-wedge": { kind: "fib-wedge", pointCount: 3, preview: "line", isBbox: false, defaults: { width: 2, levels: FIB_WEDGE_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
  pitchfan: { kind: "pitchfan", pointCount: 3, preview: "line", isBbox: false, defaults: { color: "#f23645", width: 2, levels: PITCHFAN_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
  // Factories: cyclic #80ccdb 2px; sine #159980 1px; time-cycles #159980
  // with the green fill (#6aa84f) on by default.
  "cyclic-lines": SHAPE_TOOLS["cyclic-lines"].spec,
  "sine-line": SHAPE_TOOLS["sine-line"].spec,
  "time-cycles": SHAPE_TOOLS["time-cycles"].spec,
  "fib-retracement": { kind: "fib-retracement", pointCount: 2, preview: "line", isBbox: false, hotkey: "Alt + F", defaults: { width: 2, levels: FIB_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
  // Arrow: the trend line with an arrow as `rightEnd`. Factory text: #2962FF,
  // 14px, centre / bottom.
  arrow: LINE_TOOLS.arrow.spec,
  rectangle: SHAPE_TOOLS.rectangle.spec,
  // Model: p0 = center, p1 = radius point (radius = their SCREEN distance).
  circle: SHAPE_TOOLS.circle.spec,
  ellipse: SHAPE_TOOLS.ellipse.spec,
  "price-range": { kind: "price-range", pointCount: 2, preview: "rect", isBbox: false, defaults: { width: 2, color: BLUE, fillBackground: true, backgroundColor: BLUE, transparency: 85, textColor: "#ffffff", fontSize: 12 , customTextColor: BLUE, customTextSize: 12 } },
  "date-range": { kind: "date-range", pointCount: 2, preview: "rect", isBbox: false, defaults: { width: 2, color: BLUE, fillBackground: true, backgroundColor: BLUE, transparency: 85, textColor: "#ffffff", fontSize: 12 , customTextColor: BLUE, customTextSize: 12 } },
  "date-and-price-range": { kind: "date-and-price-range", pointCount: 2, preview: "rect", isBbox: false, defaults: { width: 2, color: BLUE, fillBackground: true, backgroundColor: BLUE, transparency: 85, textColor: "#ffffff", fontSize: 12 , customTextColor: BLUE, customTextSize: 12 } },
  // forecast: p0 = entry, p1 = target (vector + success/failure zones)
  // Factory: blue (#2962FF) line and balloons, white texts, green / red
  // status banners, transparency 10.
  "position-forecast": { kind: "position-forecast", pointCount: 2, preview: "line", isBbox: false, defaults: { width: 2, color: "#2962FF", transparency: 10, sourceTextColor: "#ffffff", sourceBackColor: "#2962FF", sourceStrokeColor: "#2962FF", targetTextColor: "#ffffff", targetBackColor: "#2962FF", targetStrokeColor: "#2962FF", successTextColor: "#ffffff", successBackground: "#4caf50", failureTextColor: "#ffffff", failureBackground: "#F23645" } },
  // data-driven bbox kinds (sampled / synthesised candles inside the box)
  "bar-pattern": { kind: "bar-pattern", pointCount: 2, preview: "rect", isBbox: true },
  // Factory: variance 50. Variable-length: every click after the first adds
  // another drift segment; finished like the polylines (re-click the last
  // vertex / double-click).
  "ghost-feed": { kind: "ghost-feed", pointCount: 2, preview: "line", isBbox: false, variableLength: true, defaults: { variance: 50, transparency: 50 } },
  // 3-point
  triangle: SHAPE_TOOLS.triangle.spec,
  "parallel-channel": CHANNEL_TOOLS["parallel-channel"].spec,
  pitchfork: { kind: "pitchfork", pointCount: 3, preview: "line", isBbox: false, defaults: { color: "#f23645", width: 2, levels: PITCHFORK_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
  "trend-based-fib-extension": { kind: "trend-based-fib-extension", pointCount: 3, preview: "line", isBbox: false, defaults: { width: 2, levels: FIB_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
  "disjoint-channel": CHANNEL_TOOLS["disjoint-channel"].spec,
  "flat-top-bottom": CHANNEL_TOOLS["flat-top-bottom"].spec,
  "schiff-pitchfork": { kind: "schiff-pitchfork", pointCount: 3, preview: "line", isBbox: false, defaults: { color: "#f23645", width: 2, levels: PITCHFORK_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
  "modified-schiff-pitchfork": { kind: "modified-schiff-pitchfork", pointCount: 3, preview: "line", isBbox: false, defaults: { color: "#f23645", width: 2, levels: PITCHFORK_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
  "inside-pitchfork": { kind: "inside-pitchfork", pointCount: 3, preview: "line", isBbox: false, defaults: { color: "#f23645", width: 2, levels: PITCHFORK_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
  "fib-channel": { kind: "fib-channel", pointCount: 3, preview: "line", isBbox: false, defaults: { width: 2, levels: FIB_LEVEL_DEFAULTS, fillBackground: true, transparency: 80, showPrices: true, showCoeffs: true, fibLevelsAsPercents: false, labelFontSize: 12, horzLabelsAlign: "left", vertLabelsAlign: "middle" } },
  "rotated-rectangle": SHAPE_TOOLS["rotated-rectangle"].spec,
  // Bezier factory: fill off by default, blue back @ 50.
  curve: SHAPE_TOOLS.curve.spec,
  // Model: p0/p1 = chord ends, p2 = bulge; a 60° circular cap scaled to the
  // bulge height, filled to the chord (factory: pink #e91e63, fill at
  // transparency 80).
  arc: SHAPE_TOOLS.arc.spec,
  // 4-point
  "double-curve": SHAPE_TOOLS["double-curve"].spec,
  // N-point pattern / Elliott family (labeled polylines/polygons).
  // Factories: abcd teal green + white labels; xabcd / cypher blue line +
  // background @ transparency 85, white labels.
  "abcd-pattern": { kind: "abcd-pattern", pointCount: 4, preview: "line", isBbox: false, defaults: { color: MINTY, width: 2, textColor: "#ffffff", fontSize: 12 } },
  "xabcd-pattern": { kind: "xabcd-pattern", pointCount: 5, preview: "line", isBbox: false, defaults: { color: BLUE, width: 2, textColor: "#ffffff", backgroundColor: BLUE, fillBackground: true, transparency: 85, fontSize: 12 } },
  "cypher-pattern": { kind: "cypher-pattern", pointCount: 5, preview: "line", isBbox: false, defaults: { color: BLUE, width: 2, textColor: "#ffffff", backgroundColor: BLUE, fillBackground: true, transparency: 85, fontSize: 12 } },
  "head-and-shoulders": { kind: "head-and-shoulders", pointCount: 7, preview: "line", isBbox: false, defaults: { color: MINTY, width: 2, textColor: "#ffffff", fontSize: 12, fillBackground: true, backgroundColor: MINTY, transparency: 85 } },
  "triangle-pattern": { kind: "triangle-pattern", pointCount: 4, preview: "line", isBbox: false, defaults: { color: DEEP_PURPLE, width: 2, textColor: "#ffffff", fontSize: 12, fillBackground: true, backgroundColor: DEEP_PURPLE, transparency: 85 } },
  "three-drives-pattern": { kind: "three-drives-pattern", pointCount: 7, preview: "line", isBbox: false, defaults: { color: DEEP_PURPLE, width: 2, textColor: "#ffffff", fontSize: 12 } },
  "elliott-impulse": { kind: "elliott-impulse", pointCount: 6, preview: "line", isBbox: false, defaults: { color: "#3d85c6", width: 2 } },
  "elliott-correction": { kind: "elliott-correction", pointCount: 4, preview: "line", isBbox: false, defaults: { color: "#3d85c6", width: 2 } },
  "elliott-triangle": { kind: "elliott-triangle", pointCount: 6, preview: "line", isBbox: false, defaults: { color: ORANGE, width: 2 } },
  "elliott-double-combo": { kind: "elliott-double-combo", pointCount: 4, preview: "line", isBbox: false, defaults: { color: "#6aa84f", width: 2 } },
  "elliott-triple-combo": { kind: "elliott-triple-combo", pointCount: 6, preview: "line", isBbox: false, defaults: { color: "#6aa84f", width: 2 } },
  // freehand polylines (variable-length, double-click to finalize; pointCount = minimum)
  polyline: { kind: "polyline", pointCount: 2, preview: "line", isBbox: false, variableLength: true, defaults: { color: SKY, width: 2, fillBackground: true, transparency: 80 } },
  // Path factory: width 2, no left end, arrow right end.
  path: { kind: "path", pointCount: 2, preview: "line", isBbox: false, variableLength: true, defaults: { width: 2, leftEnd: 0, rightEnd: 1 } },
  // freehand brushes (drawn with the button held; sampled from pointer-move)
  // Brush factory: no fill (backgroundColor rgba(0, 188, 212, 0.2) =
  // cyan at transparency 80), no line ends.
  brush: { kind: "brush", pointCount: 2, preview: "line", isBbox: false, freehand: true, defaults: { color: SKY, width: 2, fillBackground: false, backgroundColor: SKY, transparency: 80, leftEnd: 0, rightEnd: 0 } },
  highlighter: { kind: "highlighter", pointCount: 2, preview: "line", isBbox: false, freehand: true, defaults: { color: "#f23645", width: 20 } },
  // text annotations (inline editor on placement / double-click)
  // Text factory: blue (#2962ff) 14px, no background (rgba(41,98,255,0.25)),
  // no border (#707070), no wrap (200px).
  text: { kind: "text", pointCount: 1, preview: "none", isBbox: false, textEditable: true, defaults: { color: BLUE, fontSize: 14, fillBackground: false, backgroundColor: BLUE, transparency: 75, drawBorder: false, borderColor: "#707070", wordWrap: false, wordWrapWidth: 200 } },
  // Note: anchor + text label, leader line #DBDBDB, label #DBDBDB on #2E2E2E.
  note: { kind: "note", pointCount: 2, preview: "line", isBbox: false, textEditable: true, defaults: { color: "#dbdbdb", textColor: "#dbdbdb", backgroundColor: "#2e2e2e", fillBackground: true, fontSize: 14 } },
  // Pin: the map pin (marker #2962FF) with a text card.
  pin: { kind: "pin", pointCount: 1, preview: "none", isBbox: false, textEditable: true, defaults: { color: "#2962ff", textColor: "#dbdbdb", fontSize: 14, fillBackground: true, backgroundColor: "#2e2e2e", transparency: 0, drawBorder: false, borderColor: "#4a4a4a" } },
  // Comment factory: white 16px text on a blue (#2962ff) balloon, blue
  // border (2px), transparency 0.
  comment: { kind: "comment", pointCount: 1, preview: "none", isBbox: false, textEditable: true, defaults: { color: BLUE, textColor: "#ffffff", fontSize: 16, backgroundColor: BLUE, borderColor: BLUE, transparency: 0 } },
  // Price note text factory: blue (#2962ff), 14px, centre / bottom (the box
  // sits above the line).
  "price-note": { kind: "price-note", pointCount: 2, preview: "line", isBbox: false, textEditable: true, defaults: { color: BLUE, textColor: BLUE, fontSize: 14, horzLabelsAlign: "center", vertLabelsAlign: "bottom", priceLabelTextColor: "#ffffff", priceLabelFontSize: 12, priceLabelBackgroundColor: BLUE, priceLabelBorderColor: BLUE } },
  // Signpost factory: 12px label, no emoji pin (plate blue #2962ff), label
  // halfway between the bar and the pane edge (position 50).
  signpost: { kind: "signpost", pointCount: 1, preview: "none", isBbox: false, textEditable: true, defaults: { fontSize: 12, showImage: false, plateColor: BLUE, signpostPosition: 50 } },
  // Callout factory: sky blue (#0097a7) border (2px) and background at
  // transparency 50, white 14px text, no wrap (200px).
  callout: { kind: "callout", pointCount: 2, preview: "line", isBbox: false, textEditable: true, defaults: { color: "#0097a7", width: 2, textColor: "#ffffff", fontSize: 14, backgroundColor: "#0097a7", transparency: 50, wordWrap: false, wordWrapWidth: 200 } },
  // font-icon (emoji / sticker / icon glyph placed at one point)
  // Icon factory: size 72, colour blue #2962ff (font icons; emoji keep their
  // own colours).
  "font-icon": { kind: "font-icon", pointCount: 1, preview: "none", isBbox: false, defaults: { fontSize: 72, color: BLUE } },
  // Table (dark theme factory): 3 x 3 empty cells, columns 120px, rows auto;
  // background #0F0F0F, border #575757 (the toolbar line colour), text
  // #DBDBDB 14px, left.
  table: { kind: "table", pointCount: 1, preview: "none", isBbox: false, defaults: { color: "#575757", backgroundColor: "#0f0f0f", textColor: "#dbdbdb", fontSize: 14, horzLabelsAlign: "left" } },
  // Image: transparency 0; the file comes from the Image dialog opened when
  // the tool is armed.
  image: { kind: "image", pointCount: 1, preview: "none", isBbox: false, defaults: { transparency: 0 } },
  // data-driven (computed over the chart's bars in the selected range).
  // Regression trend: base ± dev·σ study with "Upper/Lower Deviation" inputs
  // (+2/−2), channel fills, an "Extend Lines" toggle (right only) and the
  // Pearson's R label (`showPearsons`).
  // Factory styles: up / down lines #2962FF 2px solid, base line #F23645
  // 1px dashed, fills at transparency 70.
  "regression-trend": { kind: "regression-trend", pointCount: 2, preview: "line", isBbox: false, defaults: { upperDeviation: 2, lowerDeviation: -2, useUpperDeviation: true, useLowerDeviation: true, regressionSource: "close", showPearsons: true, fillBackground: true, transparency: 70, regressionLines: REGRESSION_LINE_DEFAULTS } },
  // fillBackground defined (off) so the Settings Background checkbox shows —
  // the renderer's band-interior fill gates on it.
  // Anchored VWAP factory: VWAP #1e88e5 1px; band fill #4caf50 at
  // transparency 95 between the upper and lower band #1, on.
  "anchored-vwap": { kind: "anchored-vwap", pointCount: 1, preview: "none", isBbox: false, defaults: { color: "#1e88e5", width: 1, vwapSource: "hlc3", levels: VWAP_BAND_DEFAULTS, fillBackground: true, backgroundColor: "#4caf50", transparency: 95 } },
  "fixed-range-volume-profile": { kind: "fixed-range-volume-profile", pointCount: 2, preview: "rect", isBbox: true },
  "anchored-volume-profile": { kind: "anchored-volume-profile", pointCount: 1, preview: "none", isBbox: false },
};

const OVERLAY_KIND_IDS = new Set<string>(Object.keys(OVERLAY_SPECS));

export function findOverlaySpec(toolId: string | null): OverlaySpec | undefined {
  if (toolId && OVERLAY_KIND_IDS.has(toolId)) {
    return OVERLAY_SPECS[toolId as DrawingKind];
  }
  return undefined;
}

/** Resolve a fresh drawing's style: DEFAULT_STYLE merged with the kind's
 *  per-tool overrides. Used both when committing a new drawing and when
 *  rendering the live placement preview, so the in-progress draw looks exactly
 *  like the finished one. */
export function defaultStyleFor(kind: DrawingKind): DrawingStyle {
  // Factory base + per-spec defaults, then any user-saved "Save as default"
  // override for this kind (so new drawings + Apply-default honour it).
  const style = { ...DEFAULT_STYLE, ...OVERLAY_SPECS[kind].defaults, ...defaultStyleOverride(kind) };
  // Deep-copy the level ladder so two drawings never share one array (level
  // edits in the settings dialog replace the array immutably, but a shared
  // reference would still leak factory-set edits across drawings).
  if (style.levels) style.levels = style.levels.map((l) => ({ ...l }));
  return style;
}

/** Factory style of a tool: base + per-spec defaults, WITHOUT the user's
 *  saved default ("Apply defaults"). */
export function factoryStyleFor(kind: DrawingKind): DrawingStyle {
  const style = { ...DEFAULT_STYLE, ...OVERLAY_SPECS[kind].defaults };
  if (style.levels) style.levels = style.levels.map((l) => ({ ...l }));
  return style;
}

/** Host hook: the user's saved default style of a tool (OpenTrader: its
 *  saved "Save as default" templates), merged over the factory defaults by
 *  `defaultStyleFor`. */
let defaultStyleOverride: (kind: string) => DrawingStyle | undefined = () => undefined;
export function setDefaultStyleOverride(fn: (kind: string) => DrawingStyle | undefined): void {
  defaultStyleOverride = fn;
}
