/*
 * The factory palette and the default levels, lines and candles: what a tool
 * draws when its style does not say. Below the tools and their drawing code,
 * which both read it.
 */
import type { DrawingKind, DrawingStyle, GannLine, GannRatioLine, GhostCandleStyle, LevelDef, RegressionLine, VolumeProfileStyle } from "./types";

// ── Factory level sets: coefficients, visibility and colours per level.
//    Shared palette:
export const GRAY = "#808080";   // grey
export const RED = "#f23645";    // red
export const ORANGE = "#ff9800"; // orange
export const GREEN = "#4caf50";  // green
export const MINTY = "#089981";  // teal green
export const SKY = "#00bcd4";    // cyan (the "sky" level colour)
export const BLUE = "#2962ff";   // blue
export const PURPLE = "#9c27b0"; // purple
export const PINK = "#e91e63";   // pink
export const DEEP_PURPLE = "#673ab7"; // deep purple (patterns, double curve)

/** The 24-level fib set (retracement / trend-based extension / channel).
 *  Default-visible: 0…1 plus the 1.618/2.618/3.618/4.236 extensions. */
// Factory order (the visible levels first, then the hidden ones); the
// renderers sort by coefficient.
export const FIB_LEVEL_DEFAULTS: LevelDef[] = [
  { coeff: 0, color: GRAY, visible: true },
  { coeff: 0.236, color: RED, visible: true },
  { coeff: 0.382, color: ORANGE, visible: true },
  { coeff: 0.5, color: GREEN, visible: true },
  { coeff: 0.618, color: MINTY, visible: true },
  { coeff: 0.786, color: SKY, visible: true },
  { coeff: 1, color: GRAY, visible: true },
  { coeff: 1.618, color: BLUE, visible: true },
  { coeff: 2.618, color: RED, visible: true },
  { coeff: 3.618, color: PURPLE, visible: true },
  { coeff: 4.236, color: PINK, visible: true },
  { coeff: 1.272, color: ORANGE, visible: false },
  { coeff: 1.414, color: RED, visible: false },
  { coeff: 2.272, color: ORANGE, visible: false },
  { coeff: 2.414, color: GREEN, visible: false },
  { coeff: 2, color: MINTY, visible: false },
  { coeff: 3, color: SKY, visible: false },
  { coeff: 3.272, color: GRAY, visible: false },
  { coeff: 3.414, color: BLUE, visible: false },
  { coeff: 4, color: RED, visible: false },
  { coeff: 4.272, color: PURPLE, visible: false },
  { coeff: 4.414, color: PINK, visible: false },
  { coeff: 4.618, color: ORANGE, visible: false },
  { coeff: 4.764, color: MINTY, visible: false },
];

/** Pitchfork family: 9 levels, default-visible .5 and 1 (the tines). The
 *  median is drawn in the drawing's base colour (default red). */
export const PITCHFORK_LEVEL_DEFAULTS: LevelDef[] = [
  { coeff: 0.25, color: "#ffb74d", visible: false }, // light orange
  { coeff: 0.382, color: "#81c784", visible: false }, // light green
  { coeff: 0.5, color: MINTY, visible: true },
  { coeff: 0.618, color: MINTY, visible: false },
  { coeff: 0.75, color: SKY, visible: false },
  { coeff: 1, color: BLUE, visible: true },
  { coeff: 1.5, color: PURPLE, visible: false },
  { coeff: 1.75, color: PINK, visible: false },
  { coeff: 2, color: "#f77c80", visible: false }, // light red
];

/** Gann fan: coeff = time-fraction of the 1/1 ray (1/8 is the steepest —
 *  it reaches the anchor move's dy in an eighth of the dt). All visible. */
export const GANN_FAN_LEVEL_DEFAULTS: LevelDef[] = [
  { coeff: 1 / 8, color: ORANGE, visible: true, label: "1/8" },
  { coeff: 1 / 4, color: MINTY, visible: true, label: "1/4" },
  { coeff: 1 / 3, color: GREEN, visible: true, label: "1/3" },
  { coeff: 1 / 2, color: MINTY, visible: true, label: "1/2" },
  { coeff: 1, color: SKY, visible: true, label: "1/1" },
  { coeff: 2, color: BLUE, visible: true, label: "2/1" },
  { coeff: 3, color: PURPLE, visible: true, label: "3/1" },
  { coeff: 4, color: PINK, visible: true, label: "4/1" },
  { coeff: 8, color: RED, visible: true, label: "8/1" },
];

/** Fib wedge: 11 levels, .236…1 visible by default (the coeff-1 pair are the
 *  wedge edges); extensions hidden. */
export const FIB_WEDGE_LEVEL_DEFAULTS: LevelDef[] = [
  { coeff: 0.236, color: RED, visible: true },
  { coeff: 0.382, color: ORANGE, visible: true },
  { coeff: 0.5, color: GREEN, visible: true },
  { coeff: 0.618, color: MINTY, visible: true },
  { coeff: 0.786, color: SKY, visible: true },
  { coeff: 1, color: GRAY, visible: true },
  { coeff: 1.618, color: BLUE, visible: false },
  { coeff: 2.618, color: RED, visible: false },
  { coeff: 3.618, color: DEEP_PURPLE, visible: false },
  { coeff: 4.236, color: PINK, visible: false },
  { coeff: 4.618, color: PINK, visible: false },
];

/** Speed-resistance fan: one ladder applied to BOTH the price and time axes.
 *  The price and time lists are separate (`levels` / `vLevels`); both factory
 *  lists are 0 · 0.25 · 0.382 · 0.5 · 0.618 · 0.75 · 1 with these colours
 *  (0 and 1 = the box edges). */
export const SPEED_FAN_LEVEL_DEFAULTS: LevelDef[] = [
  { coeff: 0, color: GRAY, visible: true },
  { coeff: 0.25, color: ORANGE, visible: true },
  { coeff: 0.382, color: SKY, visible: true },
  { coeff: 0.5, color: GREEN, visible: true },
  { coeff: 0.618, color: MINTY, visible: true },
  { coeff: 0.75, color: BLUE, visible: true },
  { coeff: 1, color: GRAY, visible: true },
];

/** Trend-based fib time (factory): 11 levels, 2px solid, 0.5 hidden; dashed
 *  #808080 2px trend lines. */
export const TREND_FIB_TIME_LEVEL_DEFAULTS: LevelDef[] = [
  { coeff: 0, color: GRAY, visible: true, width: 2, style: "solid" },
  { coeff: 0.382, color: RED, visible: true, width: 2, style: "solid" },
  { coeff: 0.5, color: "#81c784", visible: false, width: 2, style: "solid" },
  { coeff: 0.618, color: GREEN, visible: true, width: 2, style: "solid" },
  { coeff: 1, color: MINTY, visible: true, width: 2, style: "solid" },
  { coeff: 1.382, color: SKY, visible: true, width: 2, style: "solid" },
  { coeff: 1.618, color: GRAY, visible: true, width: 2, style: "solid" },
  { coeff: 2, color: BLUE, visible: true, width: 2, style: "solid" },
  { coeff: 2.382, color: PINK, visible: true, width: 2, style: "solid" },
  { coeff: 2.618, color: PURPLE, visible: true, width: 2, style: "solid" },
  { coeff: 3, color: "#673ab7", visible: true, width: 2, style: "solid" },
];
export const TREND_FIB_TIME_TREND_DEFAULT = { visible: true, color: GRAY, width: 2, style: "dashed" as const };
/** Fib "Trend line" factory: retracement / extension / circles / arcs
 *  dashed #808080 2px; fib wedge solid. */
export const FIB_TREND_LINE_DEFAULT = TREND_FIB_TIME_TREND_DEFAULT;
export const FIB_WEDGE_TREND_LINE_DEFAULT = { visible: true, color: GRAY, width: 2, style: "solid" as const };

/** Gann square / fixed: 6 levels, 11 fans (2x1, 1x1, 1x2 on), 11 arcs (all
 *  on), 2px. */
const gl = (color: string, visible: boolean): GannLine => ({ color, width: 2, visible });
const gr = (color: string, visible: boolean, x: number, y: number): GannRatioLine => ({ color, width: 2, visible, x, y });
export const GANN_LEVEL_DEFAULTS: GannLine[] = [gl(GRAY, true), gl(ORANGE, true), gl(SKY, true), gl(GREEN, true), gl(MINTY, true), gl(GRAY, true)];
export const GANN_FAN_DEFAULTS: GannRatioLine[] = [
  gr("#b39ddb", false, 8, 1), gr(RED, false, 5, 1), gr(GRAY, false, 4, 1), gr(ORANGE, false, 3, 1), gr(SKY, true, 2, 1),
  gr(GREEN, true, 1, 1), gr(MINTY, true, 1, 2), gr(MINTY, false, 1, 3), gr(BLUE, false, 1, 4), gr("#9575cd", false, 1, 5), gr("#b39ddb", false, 1, 8),
];
export const GANN_ARC_DEFAULTS: GannRatioLine[] = [
  gr(ORANGE, true, 1, 0), gr(ORANGE, true, 1, 1), gr(ORANGE, true, 1.5, 0), gr(SKY, true, 2, 0), gr(SKY, true, 2, 1),
  gr(GREEN, true, 3, 0), gr(GREEN, true, 3, 1), gr(MINTY, true, 4, 0), gr(MINTY, true, 4, 1), gr(BLUE, true, 5, 0), gr(BLUE, true, 5, 1),
];

/** Fib speed resistance fan grid (factory). */
export const SPEED_FAN_GRID_DEFAULT = { visible: true, color: "rgba(21, 56, 153, 0.8)", width: 1, style: "solid" as const };

/** Fib time zone: 11 levels at the Fibonacci sequence, the first level grey
 *  and the rest blue, all visible. Rendered as vertical lines spaced by the
 *  p0→p1 bar distance. */
export const FIB_TIMEZONE_LEVEL_DEFAULTS: LevelDef[] = [
  { coeff: 0, color: GRAY, visible: true },
  { coeff: 1, color: BLUE, visible: true },
  { coeff: 2, color: BLUE, visible: true },
  { coeff: 3, color: BLUE, visible: true },
  { coeff: 5, color: BLUE, visible: true },
  { coeff: 8, color: BLUE, visible: true },
  { coeff: 13, color: BLUE, visible: true },
  { coeff: 21, color: BLUE, visible: true },
  { coeff: 34, color: BLUE, visible: true },
  { coeff: 55, color: BLUE, visible: true },
  { coeff: 89, color: BLUE, visible: true },
];

/** Anchored VWAP ±σ bands: three upper / lower band pairs, each with its own
 *  multiplier. coeff = the band's σ multiplier. Colours: green / olive / teal. */
export const VWAP_BAND_DEFAULTS: LevelDef[] = [
  // Factory: band #1 on, #2 / #3 off.
  { coeff: 1, color: GREEN, visible: true },
  { coeff: 2, color: "#808000", visible: false },
  { coeff: 3, color: "#00897b", visible: false },
];

/** Anchored VWAP band lines (upper / lower bands #1..#3; factory: visible,
 *  #4caf50 / #808000 / #00897b, 1px, solid). */
export const VWAP_BAND_LINE_DEFAULTS: RegressionLine[] = [
  { visible: true, color: GREEN, width: 1, style: "solid" },
  { visible: true, color: "#808000", width: 1, style: "solid" },
  { visible: true, color: "#00897b", width: 1, style: "solid" },
];

/** Speed-resistance arcs: factory, 11 levels, all visible. */
export const SPEED_ARC_LEVEL_DEFAULTS: LevelDef[] = [
  { coeff: 0.236, color: RED, visible: true },
  { coeff: 0.382, color: ORANGE, visible: true },
  { coeff: 0.5, color: MINTY, visible: true },
  { coeff: 0.618, color: GREEN, visible: true },
  { coeff: 0.786, color: SKY, visible: true },
  { coeff: 1, color: GRAY, visible: true },
  { coeff: 1.618, color: BLUE, visible: true },
  { coeff: 2.618, color: PINK, visible: true },
  { coeff: 3.618, color: BLUE, visible: true },
  { coeff: 4.236, color: PINK, visible: true },
  { coeff: 4.618, color: RED, visible: true },
];

/** Fib circles (factory): 11 levels, all visible. */
export const FIB_CIRCLE_LEVEL_DEFAULTS: LevelDef[] = [
  { coeff: 0.236, color: RED, visible: true },
  { coeff: 0.382, color: ORANGE, visible: true },
  { coeff: 0.5, color: MINTY, visible: true },
  { coeff: 0.618, color: GREEN, visible: true },
  { coeff: 0.786, color: SKY, visible: true },
  { coeff: 1, color: GRAY, visible: true },
  { coeff: 1.618, color: BLUE, visible: true },
  { coeff: 2.618, color: PINK, visible: true },
  { coeff: 3.618, color: BLUE, visible: true },
  { coeff: 4.236, color: PINK, visible: true },
  { coeff: 4.618, color: RED, visible: true },
];

/** Gann box (factory): the 7 price levels and the 7 time levels are the same
 *  ladder, all visible; one list drives both axes here. */
export const GANN_BOX_LEVEL_DEFAULTS: LevelDef[] = [
  { coeff: 0, color: GRAY, visible: true },
  { coeff: 0.25, color: ORANGE, visible: true },
  { coeff: 0.382, color: SKY, visible: true },
  { coeff: 0.5, color: GREEN, visible: true },
  { coeff: 0.618, color: MINTY, visible: true },
  { coeff: 0.75, color: BLUE, visible: true },
  { coeff: 1, color: GRAY, visible: true },
];

/** Elliott wave degrees (value = index; English titles) and the factory
 *  degree (Intermediate). */
export const ELLIOTT_DEGREE_NAMES = [
  "Supermillennium", "Millennium", "Submillennium", "Grand supercycle", "Supercycle",
  "Cycle", "Primary", "Intermediate", "Minor", "Minute", "Minuette", "Subminuette",
  "Micro", "Submicro", "Minuscule",
] as const;
export const ELLIOTT_DEFAULT_DEGREE = 7;
export const ELLIOTT_KINDS = new Set<string>(["elliott-impulse", "elliott-correction", "elliott-triangle", "elliott-double-combo", "elliott-triple-combo"]);

/** Ghost feed candle style (factory: light green / light red bodies, green /
 *  red borders, grey wick). */
export const GHOST_CANDLE_DEFAULTS: GhostCandleStyle = {
  upColor: "#ACE5DC",
  downColor: "#FAA1A4",
  drawBorder: true,
  borderUpColor: "#089981",
  borderDownColor: "#F23645",
  drawWick: true,
  wickColor: "#808080",
};

/** Regression trend line styles (factory: up / down lines #2962ff 2px solid,
 *  base line #f23645 1px dashed). The lines are drawn opaque, the fills at
 *  the style transparency. */
export const REGRESSION_LINE_DEFAULTS: { base: RegressionLine; up: RegressionLine; down: RegressionLine } = {
  base: { visible: true, color: RED, width: 1, style: "dashed" },
  up: { visible: true, color: BLUE, width: 2, style: "solid" },
  down: { visible: true, color: BLUE, width: 2, style: "solid" },
};

/** Volume profile tools: factory defaults (24 rows, Up/Down, 70% value area,
 *  histogram 30% of the box, POC 2 px on, VAH / VAL 2 px off, developing
 *  plots 1 px off) with the dark-theme colours (light grey lines and values,
 *  sky blue at 50 / 75 % up, pink at 50 / 75 % down, cyan developing VA, sky
 *  blue at 5 % box). Fixed range draws from the left edge, anchored from the
 *  right. */
export function volumeProfileDefaults(kind: DrawingKind): VolumeProfileStyle {
  const line = (visible: boolean, color: string, width: number): RegressionLine => ({ visible, color, width, style: "solid" });
  return {
    rowsLayout: "rows",
    rows: 24,
    volume: "upDown",
    vaVolume: 70,
    extendRight: false,
    visible: true,
    showValues: false,
    valuesColor: "#DBDBDB",
    percentWidth: 30,
    placement: kind === "anchored-volume-profile" ? "right" : "left",
    upColor: "rgba(38, 198, 218, 0.5)",
    downColor: "rgba(236, 64, 122, 0.5)",
    vaUpColor: "rgba(38, 198, 218, 0.75)",
    vaDownColor: "rgba(236, 64, 122, 0.75)",
    vah: line(false, "#DBDBDB", 2),
    val: line(false, "#DBDBDB", 2),
    poc: line(true, "#DBDBDB", 2),
    developingPoc: line(false, "#DBDBDB", 1),
    developingVah: line(false, "#00BCD4", 1),
    developingVal: line(false, "#00BCD4", 1),
    boxColor: "rgba(38, 198, 218, 0.05)",
  };
}

/** The drawing's volume profile settings over the factory ones. */
export function volumeProfileStyle(kind: DrawingKind, s: DrawingStyle): VolumeProfileStyle {
  return { ...volumeProfileDefaults(kind), ...(s.vp ?? {}) };
}

/** Parallel channel: 7 levels, coeff = share of the p0 -> p2 offset;
 *  0 / 0.5 / 1 visible, 0 and 1 solid 2px, 0.5 dashed 1px, all blue (#2962ff). */
export const PARALLEL_CHANNEL_LEVEL_DEFAULTS: LevelDef[] = [-0.25, 0, 0.25, 0.5, 0.75, 1, 1.25].map((coeff, i) => ({
  coeff,
  color: BLUE,
  visible: i === 1 || i === 3 || i === 5,
  width: i === 1 || i === 5 ? 2 : 1,
  style: i === 3 ? "dashed" : "solid",
}));

/** Pitchfan: the pitchfork ladder, except the visible 0.5 ray is cyan. */
export const PITCHFAN_LEVEL_DEFAULTS: LevelDef[] = PITCHFORK_LEVEL_DEFAULTS.map((l) =>
  l.coeff === 0.5 ? { ...l, color: SKY } : l,
);
