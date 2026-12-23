/*
 * Per-kind specs for the SVG overlay: click-count, preview style, and
 * whether the kind uses the bbox-corner-remap drag pattern (rectangle,
 * circle, date-and-price-range) instead of the per-point drag pattern.
 *
 * Full DrawingSpec (defaults/floatingToolbar/settingsTabs) lands later
 * when the SelectedToolbar + SettingsDialog ports happen.
 */
import { CHANNEL_TOOLS } from "./tools/channels";
import { DATA_TOOLS } from "./tools/data";
import { FIB_TOOLS } from "./tools/fib";
import { GANN_TOOLS } from "./tools/gann";
import { LINE_TOOLS } from "./tools/lines";
import { MARKER_TOOLS } from "./tools/markers";
import { MEASURE_TOOLS } from "./tools/measures";
import { PANE_LINE_TOOLS } from "./tools/pane-lines";
import { PATTERN_TOOLS } from "./tools/patterns";
import { SHAPE_TOOLS } from "./tools/shapes";
import { TEXT_TOOLS } from "./tools/text";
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
  "arrow-marker": MARKER_TOOLS["arrow-marker"].spec,
  "arrow-mark-up": MARKER_TOOLS["arrow-mark-up"].spec,
  "arrow-mark-down": MARKER_TOOLS["arrow-mark-down"].spec,
  "arrow-mark-left": MARKER_TOOLS["arrow-mark-left"].spec,
  "arrow-mark-right": MARKER_TOOLS["arrow-mark-right"].spec,
  "price-label": MARKER_TOOLS["price-label"].spec,
  "flag-mark": MARKER_TOOLS["flag-mark"].spec,
  // 2-point
  "trend-line": LINE_TOOLS["trend-line"].spec,
  ray: LINE_TOOLS.ray.spec,
  "extended-line": LINE_TOOLS["extended-line"].spec,
  "info-line": LINE_TOOLS["info-line"].spec,
  "trend-angle": LINE_TOOLS["trend-angle"].spec,
  "long-position": MEASURE_TOOLS["long-position"].spec,
  "short-position": MEASURE_TOOLS["short-position"].spec,
  "gann-fan": GANN_TOOLS["gann-fan"].spec,
  "gann-box": GANN_TOOLS["gann-box"].spec,
  // Factory: fills default OFF (unlike the retracement family).
  // Fib time zone labels: on, right / bottom.
  "fib-time-zone": FIB_TOOLS["fib-time-zone"].spec,
  "fib-circles": FIB_TOOLS["fib-circles"].spec,
  "fib-speed-resistance-fan": FIB_TOOLS["fib-speed-resistance-fan"].spec,
  "fib-speed-resistance-arcs": FIB_TOOLS["fib-speed-resistance-arcs"].spec,
  // Factory: cyan (#00bcd4), 2px.
  "fib-spiral": FIB_TOOLS["fib-spiral"].spec,
  // Trend-based fib time (3 clicks), Gann square fixed / Gann square (2
  // clicks), Sector = projection (3 clicks, wedge model, one level).
  "trend-based-fib-time": FIB_TOOLS["trend-based-fib-time"].spec,
  "gann-square-fixed": GANN_TOOLS["gann-square-fixed"].spec,
  "gann-square": GANN_TOOLS["gann-square"].spec,
  sector: SHAPE_TOOLS.sector.spec,
  "fib-wedge": FIB_TOOLS["fib-wedge"].spec,
  pitchfan: GANN_TOOLS.pitchfan.spec,
  // Factories: cyclic #80ccdb 2px; sine #159980 1px; time-cycles #159980
  // with the green fill (#6aa84f) on by default.
  "cyclic-lines": SHAPE_TOOLS["cyclic-lines"].spec,
  "sine-line": SHAPE_TOOLS["sine-line"].spec,
  "time-cycles": SHAPE_TOOLS["time-cycles"].spec,
  "fib-retracement": FIB_TOOLS["fib-retracement"].spec,
  // Arrow: the trend line with an arrow as `rightEnd`. Factory text: #2962FF,
  // 14px, centre / bottom.
  arrow: LINE_TOOLS.arrow.spec,
  rectangle: SHAPE_TOOLS.rectangle.spec,
  // Model: p0 = center, p1 = radius point (radius = their SCREEN distance).
  circle: SHAPE_TOOLS.circle.spec,
  ellipse: SHAPE_TOOLS.ellipse.spec,
  "price-range": MEASURE_TOOLS["price-range"].spec,
  "date-range": MEASURE_TOOLS["date-range"].spec,
  "date-and-price-range": MEASURE_TOOLS["date-and-price-range"].spec,
  "position-forecast": MEASURE_TOOLS["position-forecast"].spec,
  "bar-pattern": MARKER_TOOLS["bar-pattern"].spec,
  "ghost-feed": MARKER_TOOLS["ghost-feed"].spec,
  // 3-point
  triangle: SHAPE_TOOLS.triangle.spec,
  "parallel-channel": CHANNEL_TOOLS["parallel-channel"].spec,
  pitchfork: GANN_TOOLS.pitchfork.spec,
  "trend-based-fib-extension": FIB_TOOLS["trend-based-fib-extension"].spec,
  "disjoint-channel": CHANNEL_TOOLS["disjoint-channel"].spec,
  "flat-top-bottom": CHANNEL_TOOLS["flat-top-bottom"].spec,
  "schiff-pitchfork": GANN_TOOLS["schiff-pitchfork"].spec,
  "modified-schiff-pitchfork": GANN_TOOLS["modified-schiff-pitchfork"].spec,
  "inside-pitchfork": GANN_TOOLS["inside-pitchfork"].spec,
  "fib-channel": FIB_TOOLS["fib-channel"].spec,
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
  "abcd-pattern": PATTERN_TOOLS["abcd-pattern"].spec,
  "xabcd-pattern": PATTERN_TOOLS["xabcd-pattern"].spec,
  "cypher-pattern": PATTERN_TOOLS["cypher-pattern"].spec,
  "head-and-shoulders": PATTERN_TOOLS["head-and-shoulders"].spec,
  "triangle-pattern": PATTERN_TOOLS["triangle-pattern"].spec,
  "three-drives-pattern": PATTERN_TOOLS["three-drives-pattern"].spec,
  "elliott-impulse": PATTERN_TOOLS["elliott-impulse"].spec,
  "elliott-correction": PATTERN_TOOLS["elliott-correction"].spec,
  "elliott-triangle": PATTERN_TOOLS["elliott-triangle"].spec,
  "elliott-double-combo": PATTERN_TOOLS["elliott-double-combo"].spec,
  "elliott-triple-combo": PATTERN_TOOLS["elliott-triple-combo"].spec,
  // freehand polylines (variable-length, double-click to finalize; pointCount = minimum)
  polyline: PATTERN_TOOLS.polyline.spec,
  path: PATTERN_TOOLS.path.spec,
  // freehand brushes (drawn with the button held; sampled from pointer-move)
  brush: PATTERN_TOOLS.brush.spec,
  highlighter: PATTERN_TOOLS.highlighter.spec,
  text: TEXT_TOOLS.text.spec,
  note: TEXT_TOOLS.note.spec,
  pin: TEXT_TOOLS.pin.spec,
  comment: TEXT_TOOLS.comment.spec,
  "price-note": TEXT_TOOLS["price-note"].spec,
  signpost: TEXT_TOOLS.signpost.spec,
  callout: TEXT_TOOLS.callout.spec,
  "font-icon": MARKER_TOOLS["font-icon"].spec,
  table: TEXT_TOOLS.table.spec,
  image: TEXT_TOOLS.image.spec,
  "regression-trend": DATA_TOOLS["regression-trend"].spec,
  "anchored-vwap": DATA_TOOLS["anchored-vwap"].spec,
  "fixed-range-volume-profile": DATA_TOOLS["fixed-range-volume-profile"].spec,
  "anchored-volume-profile": DATA_TOOLS["anchored-volume-profile"].spec,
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
