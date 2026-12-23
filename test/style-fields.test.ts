/**
 * Which style fields each tool honours, measured: a field belongs to a tool when changing it changes the tool's scene
 * or its axis labels. The result is src/core/style-fields.ts, generated here: run `npm test -- -u` after a change to a
 * tool's drawing. Fields that only show beside another (a fill colour needs the fill on, a stats row the stats box)
 * are tried with those on.
 */
import { describe, expect, it } from "vitest";
import type { Time } from "lightweight-charts";
import {
  buildNewDrawing, defaultStyleFor, drawingAxisLabels, OVERLAY_SPECS, sceneOf,
  type Coords, type Drawing, type DrawingKind, type DrawingStyle, type OHLC, type Pt,
} from "lightweight-charts-drawing";

const stubCanvas = { getContext: () => ({ measureText: (s: string) => ({ width: s.length * 7 }), font: "" }) };
(globalThis as { document?: unknown }).document ??= { createElement: () => stubCanvas, addEventListener() {}, removeEventListener() {}, body: {} };
(globalThis as { getComputedStyle?: unknown }).getComputedStyle ??= () => ({ fontFamily: "sans-serif" });

const W = 800;
const H = 500;
const T0 = Date.UTC(2026, 0, 5) / 1000;
const bars: OHLC[] = Array.from({ length: 200 }, (_, i) => {
  const mid = 100 + Math.sin(i / 7) * 10 + i / 20;
  return { time: (T0 + i * 60) as Time, open: mid - 0.5, high: mid + 2, low: mid - 2.5, close: mid + 0.7, volume: 1000 + 37 * (i % 11) };
});
const coordsOf = (log: boolean): Coords => ({
  priceToY: (p) => H / 2 - (p - 100) * 5,
  yToPrice: (y) => 100 + (H / 2 - y) / 5,
  isLog: () => log,
  timeToX: (t) => (((t as number) - T0) / 60) * 8,
  xToTime: (x) => (T0 + Math.round(x / 8) * 60) as Time,
  barAt: (t) => bars[Math.round(((t as number) - T0) / 60)] ?? null,
  timeToBarIndex: (t) => Math.round(((t as number) - T0) / 60),
  barIndexToTime: (i) => (T0 + i * 60) as Time,
  bars: () => bars,
  visibleTimeRange: () => ({ from: T0, to: T0 + 100 * 60 }),
  indicatorValuesAt: () => [],
  pipSize: () => 0.01,
  addPriceLine: () => { throw new Error("not used"); },
  removePriceLine: () => {},
  zoomToScreenRect: () => {},
  formatTime: (t) => String(t),
  timeAxis: () => ({ height: 28, width: W, fontSize: 12, fontFamily: "sans-serif" }),
  timeInfo: () => ({ timeZone: "UTC", intraday: true }),
}) as Coords;

const bool = [false, true] as const;
const colour = ["#010203", "#a1b2c3"] as const;
/** Two values of every field that is one plain setting. */
const FIELDS: { [K in keyof DrawingStyle]?: readonly [DrawingStyle[K], DrawingStyle[K]] } = {
  color: colour, width: [1, 4], lineStyle: ["solid", "dashed"], textColor: colour,
  extendLeft: bool, extendRight: bool, extendTop: bool, extendBottom: bool, extendLine: bool, extendLines: bool,
  showMiddlePoint: bool, leftEnd: [0, 1], rightEnd: [0, 1], middleLine: bool,
  text: ["a", "bcd"], fontSize: [10, 20], bold: bool, italic: bool,
  horzLabelsAlign: ["left", "right"], vertLabelsAlign: ["top", "bottom"], horzTextAlign: ["left", "right"], vertTextAlign: ["top", "bottom"],
  textOrientation: ["vertical", "horizontal"],
  showStats: bool, statsPosition: [0, 2], showPriceRange: bool, showPercentPriceRange: bool, showPipsPriceRange: bool, showBarsRange: bool,
  showDateTimeRange: bool, showDistance: bool, showAngle: bool, showVolume: bool,
  showText: bool, fullCircles: bool, counterclockwise: bool, reverse: bool, fibLevelsAsPercents: bool, fibLevelsBasedOnLogScale: bool,
  showPrices: bool, showCoeffs: bool, showLabels: bool, showLeftLabels: bool, showRightLabels: bool, showTopLabels: bool, showBottomLabels: bool,
  labelFontSize: [10, 20],
  fillBackground: bool, backgroundColor: colour, transparency: [10, 60], fillVertBackground: bool, vertTransparency: [10, 60],
  sectorColor1: colour, sectorColor2: colour, borderColor: colour, borderWidth: [1, 4], drawBorder: bool, wordWrap: bool, wordWrapWidth: [60, 300],
  fillLabelBackground: bool, labelBackgroundColor: colour,
  customTextColor: colour, customTextSize: [10, 20], customTextBold: bool, customTextItalic: bool,
  showImage: bool, plateColor: colour, signpostPosition: [20, 80], showWave: bool, elliottDegree: [3, 9],
  showPriceLabels: bool, showTime: bool,
  stopLevel: [2, 5], profitLevel: [2, 5], accountSize: [1000, 5000], riskPercent: [10, 25], lotSize: [1, 3], riskDisplayMode: ["percents", "money"],
  riskAmount: [100, 300], leverage: [1, 10000], qtyPrecision: ["1", "4"], stopColor: colour, stopTransparency: [10, 60], targetColor: colour,
  targetTransparency: [10, 60], compactStats: bool,
  sourceTextColor: colour, sourceBackColor: colour, sourceStrokeColor: colour, targetTextColor: colour, targetBackColor: colour, targetStrokeColor: colour,
  successTextColor: colour, successBackground: colour, failureTextColor: colour, failureBackground: colour,
  priceLabelTextColor: colour, priceLabelFontSize: [10, 20], priceLabelBold: bool, priceLabelItalic: bool, priceLabelBackgroundColor: colour, priceLabelBorderColor: colour,
  patternMode: ["bars", "line"], mirrored: bool, flipped: bool, variance: [10, 90],
  upperDeviation: [1, 3], lowerDeviation: [-1, -3], useUpperDeviation: bool, useLowerDeviation: bool, regressionSource: ["close", "high"], showPearsons: bool,
  vwapSource: ["hlc3", "high"], vwapBandsMode: ["stdev", "percent"], vwapPriceLabel: bool,
};
/** Fields that hold a list or a group of settings: a tool has them when its factory style does. */
const GROUPS = [
  "levels", "vLevels", "rectMiddleLine", "fibTrendLine", "fanGrid", "fans", "gannLevels", "gannFans", "gannArcs",
  "ghostCandle", "regressionLines", "vwapUpper", "vwapLower", "vp", "positionStats",
] as const;

/** Every switch another field waits for, on. */
const OPEN: Partial<DrawingStyle> = {
  tableCells: [["a", "b"], ["c", "d"]],
  text: "abc", fillBackground: true, fillVertBackground: true, drawBorder: true, wordWrap: true, fillLabelBackground: true, showImage: true,
  showStats: true, showPriceRange: true, showPercentPriceRange: true, showPipsPriceRange: true, showBarsRange: true, showDateTimeRange: true,
  showDistance: true, showAngle: true, showVolume: true, showText: true, showLabels: true, showPrices: true, showCoeffs: true,
};

/** The scene and the axis labels of one drawing of `kind`, as text. */
function look(kind: DrawingKind, patch: Partial<DrawingStyle>, open: Partial<DrawingStyle>, log: boolean, narrowing: boolean): string {
  const coords = coordsOf(log);
  const spec = OVERLAY_SPECS[kind];
  const n = Math.max(1, spec.pointCount + (spec.variableLength ? 1 : 0));
  const clicks = Array.from({ length: n }, (_, k) => ({ time: (T0 + (30 + k * 6) * 60) as Time, price: narrowing ? 100 + ((k % 2 === 0 ? -1 : 1) * 12) / (k + 1) : 100 + (k % 2 === 0 ? -3 : 4) + k }));
  const nd = buildNewDrawing(kind, clicks) as Partial<Drawing> | null;
  const base = defaultStyleFor(kind);
  const levels = base.levels?.map((l) => ({ ...l, text: "lv" }));
  const d = {
    points: clicks, ...nd, id: "d", kind, closed: true,
    text: "some words here",
    glyph: "★",
    pattern: { base: 100, bars: bars.slice(30, 36).map((b) => [b.open, b.high, b.low, b.close]) },
    ghost: { seed: 7, amplitude: 2 },
    style: { ...base, ...(levels ? { levels } : {}), ...open, ...patch },
  } as unknown as Drawing;
  const pts: Pt[] = d.points.map((p) => ({ x: coords.timeToX(p.time)!, y: coords.priceToY(p.price)! }));
  // Selected too: some parts (a line's middle point, a pin's card) are drawn only then.
  const scenes = [false, true].map((selected) => sceneOf(d, pts, { w: W, h: H, coords, selected, hovered: selected }));
  return JSON.stringify([scenes, drawingAxisLabels(d, pts, coords)]);
}

/** What the scenes cannot show here: an image's transparency (nothing is drawn until its file is loaded), the vertical
 *  line's run through the other panes (the runtime's), and the volume profile's settings (one group, read through
 *  `volumeProfileStyle`, absent from the factory style). */
const UNSEEN: Partial<Record<DrawingKind, readonly (keyof DrawingStyle)[]>> = {
  image: ["transparency"],
  "fixed-range-volume-profile": ["vp"],
  "anchored-volume-profile": ["vp"],
};

/** Tried without and with a stop and target level, which a drawing placed on a chart carries. */
const STARTS: Partial<DrawingStyle>[] = [{}, OPEN, { ...OPEN, stopLevel: 3, profitLevel: 4, riskDisplayMode: "money", riskAmount: 100 }];

describe("style fields each tool honours", () => {
  it("matches what its drawing changes with", async () => {
    const lines: string[] = [];
    for (const kind of Object.keys(OVERLAY_SPECS) as DrawingKind[]) {
      const base = defaultStyleFor(kind);
      const has: string[] = (Object.keys(FIELDS) as (keyof typeof FIELDS)[]).filter((f) => {
        const [a, b] = FIELDS[f]!;
        // The log scale matters to the one field that is about it, the narrowing points to the patterns.
        const logs = f === "fibLevelsBasedOnLogScale" ? [true] : [false];
        const shapes = kind.endsWith("-pattern") ? [false, true] : [false];
        return STARTS.some((open) => logs.some((log) => shapes.some((n) => look(kind, { [f]: a }, open, log, n) !== look(kind, { [f]: b }, open, log, n))));
      });
      has.push(...GROUPS.filter((g) => base[g] != null), ...(UNSEEN[kind] ?? []));
      lines.push(`  "${kind}": [${has.map((f) => `"${f}"`).join(", ")}],`);
    }
    const file = `/*
 * The style fields each tool honours, for a host's settings: changing any other field changes nothing on that tool.
 * Generated by test/style-fields.test.ts, which measures it from the scenes; do not edit, run \`npm test -- -u\`.
 */
import type { DrawingKind, DrawingStyle } from "./types";

export const STYLE_FIELDS: Record<DrawingKind, readonly (keyof DrawingStyle)[]> = {
${lines.join("\n")}
};
`;
    await expect(file).toMatchFileSnapshot("../src/core/style-fields.ts");
  }, 30_000);
});
