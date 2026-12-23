import { expect, it } from "vitest";
import type { Time } from "lightweight-charts";
import { defaultStyleFor, OVERLAY_SPECS, sceneOf, type Coords, type Drawing, type DrawingKind, type OHLC, type Pt, type Scene } from "lightweight-charts-drawing";
import { hitTestKind } from "../src/core/kinds/hit-tests";

const stubCanvas = { getContext: () => ({ measureText: (s: string) => ({ width: s.length * 7 }), font: "" }) };
(globalThis as { document?: unknown }).document ??= { createElement: () => stubCanvas, addEventListener() {}, removeEventListener() {}, body: {} };
(globalThis as { getComputedStyle?: unknown }).getComputedStyle ??= () => ({ fontFamily: "sans-serif" });

const W = 800;
const H = 500;
const bars: OHLC[] = Array.from({ length: 200 }, (_, i) => {
  const mid = 100 + Math.sin(i / 7) * 10;
  return { time: (i * 60) as Time, open: mid - 0.5, high: mid + 2, low: mid - 2.5, close: mid + 0.7, volume: 1000 + 37 * (i % 11) };
});
const index = (t: Time) => Math.round((t as number) / 60);
const coords = {
  priceToY: (p: number) => H / 2 - (p - 100) * 5,
  yToPrice: (y: number) => 100 + (H / 2 - y) / 5,
  isLog: () => false,
  timeToX: (t: Time) => index(t) * 8,
  xToTime: (x: number) => (Math.round(x / 8) * 60) as Time,
  barAt: (t: Time) => bars[index(t)] ?? null,
  timeToBarIndex: index,
  barIndexToTime: (i: number) => (i * 60) as Time,
  bars: () => bars,
  visibleTimeRange: () => ({ from: 0, to: 100 * 60 }),
  indicatorValuesAt: () => [],
  pipSize: () => 0.01,
  formatTime: String,
  timeAxis: () => ({ height: 28, width: W, fontSize: 12, fontFamily: "sans-serif" }),
  timeInfo: () => ({ timeZone: "UTC", intraday: true }),
} as unknown as Coords;

const zigzag: Pt[] = [[200, 300], [264, 180], [328, 260], [400, 120], [448, 240], [520, 160], [600, 280]].map(([x, y]) => ({ x, y }));

/** Points along every line the scene draws, but those marked `inert` (drawn, never a target). */
function drawnPoints(scene: Scene): Pt[] {
  return scene.flatMap((item) => {
    if ("inert" in item && item.inert) return [];
    if (item.t === "group") return item.transform ? [] : drawnPoints(item.items);
    if (item.t !== "line" && ((item.t !== "polyline" && item.t !== "polygon") || !item.stroke || item.stroke === "none" || item.stroke === "transparent")) return [];
    const run = item.t === "line" ? [item.a, item.b] : item.t === "polygon" ? [...item.pts, item.pts[0]] : item.pts;
    return run.slice(1).flatMap((b, i) => [0.13, 0.37, 0.61, 0.89].map((f) => ({ x: run[i].x + (b.x - run[i].x) * f, y: run[i].y + (b.y - run[i].y) * f })));
  }).filter((p) => p.x >= 0 && p.x <= W && p.y >= 0 && p.y <= H);
}

it("every line a tool draws can be grabbed", () => {
  const missed: string[] = [];
  let checked = 0;
  for (const kind of Object.keys(OVERLAY_SPECS) as DrawingKind[]) {
    const spec = OVERLAY_SPECS[kind];
    const pts = zigzag.slice(0, Math.max(spec.pointCount, kind.endsWith("-position") ? 2 : spec.variableLength || spec.freehand ? 5 : 1));
    const points = pts.map((p) => ({ time: coords.xToTime(p.x)!, price: coords.yToPrice(p.y)! }));
    const d = { id: "x", kind, fmt: 2, text: "note", ghost: { seed: 7, amplitude: 1.5 }, points, style: defaultStyleFor(kind) } as unknown as Drawing;
    for (const p of drawnPoints(sceneOf(d, pts, { w: W, h: H, coords, selected: false }))) {
      checked++;
      const hit = hitTestKind(d, pts, p, W, H, coords);
      if (!hit || (hit.hit === "body" && hit.background)) missed.push(`${kind} at ${Math.round(p.x)}, ${Math.round(p.y)}`);
    }
  }
  expect(missed).toEqual([]);
  expect(checked).toBeGreaterThan(1000);
});
