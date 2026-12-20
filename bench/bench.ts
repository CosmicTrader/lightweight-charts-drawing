/*
 * Per-frame cost of the drawing layer: what the DrawingManager does on every
 * frame while the chart moves, timed in a real browser canvas.
 *
 * One 1600x900 chart of 10,000 one-minute bars and a seeded mix of drawings.
 * For each case (drawing count x layout) the visible window of 220 bars is
 * panned in 60 steps; each step is a frame, and three costs are timed:
 *   build  manager.scenes(w, h): every shown drawing's scene (the pane view's draw, first half)
 *   paint  drawScene of those scenes into a canvas of the pane's size (the draw, second half)
 *   hover  one pointer move: the manager's hit test of the topmost drawing under the cursor
 * Layouts: "history" spreads the drawings over all 10,000 bars (most are off
 * screen, as marks over months are); "visible" puts them all inside the window.
 *
 * Only the drawing layer is timed, not the chart's own candles and axes.
 * Frames are real: the chart applies a pan only when it paints, so each step
 * waits for that paint. The page posts its result to the bench server, which
 * writes bench/results/<out>.txt (bench/README.md). `?quick` runs the 100 and
 * 1,000 cases only; `?out=<name>` names the result file; `?kinds=a,b` runs
 * only the per-tool rows of those kinds; `?strip=clip,text` paints the scenes
 * without those item types (to see what a tool's paint time is spent on).
 */
import { CandlestickSeries, createChart, type IChartApi, type ISeriesApi, type Time } from "lightweight-charts";
import { DrawingManager, drawScene, VERSION, type DrawingKind, type SceneItem } from "../src";

// Time spent measuring label text (scene/text.ts measures through a 2D canvas context).
let measureMs = 0;
let measureCalls = 0;
/** Only measuring inside the timed build and paint counts, not the chart's own repaint between frames. */
let timing = false;
const realMeasure = CanvasRenderingContext2D.prototype.measureText;
CanvasRenderingContext2D.prototype.measureText = function (this: CanvasRenderingContext2D, text: string) {
  const t = performance.now();
  const m = realMeasure.call(this, text);
  if (timing) {
    measureMs += performance.now() - t;
    measureCalls++;
  }
  return m;
};

const PARAMS = new URLSearchParams(location.search);
/** Item types left out of the paint (`?strip=`); a stripped clip also drops every item's clip reference. */
const STRIP = new Set((PARAMS.get("strip") ?? "").split(",").filter(Boolean));
function stripped(items: SceneItem[]): SceneItem[] {
  if (!STRIP.size) return items;
  return items
    .filter((it) => !STRIP.has(it.t))
    .map((it) => (it.t === "group" ? { ...it, items: stripped(it.items) } : STRIP.has("clip") && "clip" in it && it.clip ? { ...it, clip: undefined } : it));
}

const BARS = 10_000;
const WINDOW = 220;
const FRAMES = 60;
const WARMUP = 10;
const W = 1600;
const H = 900;

/** mulberry32: a small seeded PRNG, so every run places the same drawings. */
function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Bar = { time: Time; open: number; high: number; low: number; close: number };

function makeBars(): Bar[] {
  const rnd = seeded(7);
  const start = Date.UTC(2026, 9, 1) / 1000;
  let p = 78_000;
  const out: Bar[] = [];
  for (let i = 0; i < BARS; i++) {
    const o = p;
    const c = o * (1 + (rnd() - 0.5) * 0.002);
    out.push({ time: (start + i * 60) as Time, open: o, high: Math.max(o, c) * (1 + rnd() * 0.0007), low: Math.min(o, c) * (1 - rnd() * 0.0007), close: c });
    p = c;
  }
  return out;
}

/** The mix, out of 20: what hand marking on a price chart mostly uses. */
const MIX: [DrawingKind, number][] = [
  ["trend-line", 5],
  ["ray", 2],
  ["horizontal-line", 3],
  ["rectangle", 3],
  ["fib-retracement", 2],
  ["parallel-channel", 1],
  ["text", 1],
  ["long-position", 1],
  ["arrow-mark-up", 1],
  ["price-label", 1],
];
const KINDS: DrawingKind[] = MIX.flatMap(([k, n]) => Array<DrawingKind>(n).fill(k));

function drawing(kind: DrawingKind, bars: Bar[], i: number, span: number): Record<string, unknown> {
  const a = bars[i];
  const b = bars[Math.min(bars.length - 1, i + span)];
  const pt = (bar: Bar, price: number) => ({ time: bar.time, price });
  switch (kind) {
    case "horizontal-line":
    case "arrow-mark-up":
    case "price-label":
      return { kind, points: [pt(a, a.high)] };
    case "text":
      return { kind, points: [pt(a, a.high)], text: "swing high" };
    case "parallel-channel":
      return { kind, points: [pt(a, a.low), pt(b, b.high), pt(a, a.low * 1.002)] };
    case "long-position":
      return { kind, points: [pt(a, a.close), pt(b, a.close * 0.995), pt(b, a.close * 1.01)] };
    case "rectangle":
      return { kind, points: [pt(a, a.high), pt(b, b.low)] };
    default:
      return { kind, points: [pt(a, a.low), pt(b, b.high)] };
  }
}

type Stat = { median: number; p95: number };
function stat(xs: number[]): Stat {
  const s = [...xs].sort((x, y) => x - y);
  const q = (f: number) => s[Math.min(s.length - 1, Math.floor(f * s.length))];
  return { median: +q(0.5).toFixed(3), p95: +q(0.95).toFixed(3) };
}

type CaseResult = {
  drawings: number;
  layout: string;
  shownScenes: number;
  build: Stat;
  paint: Stat;
  frame: Stat;
  hover: Stat;
  fps: number;
  /** Label text measuring per frame, inside build and paint. */
  measureMsPerFrame: number;
  measureCallsPerFrame: number;
  /** False when panning did not move the drawings on screen: the result would mean nothing. */
  panMoved: boolean;
};

const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));

async function runCase(chart: IChartApi, series: ISeriesApi<"Candlestick">, bars: Bar[], count: number, layout: "history" | "visible"): Promise<CaseResult> {
  const dm = new DrawingManager(chart, series, { bars: () => bars });
  const rnd = seeded(count * 31 + (layout === "visible" ? 1 : 0));
  for (let n = 0; n < count; n++) {
    const kind = KINDS[Math.floor(rnd() * KINDS.length)];
    const span = 5 + Math.floor(rnd() * 55);
    const lo = layout === "visible" ? BARS - WINDOW : 0;
    const i = lo + Math.floor(rnd() * (BARS - lo - span - 1));
    dm.add(drawing(kind, bars, i, span) as never);
  }
  const ctx = (document.getElementById("paint") as HTMLCanvasElement).getContext("2d")!;
  const opts = { fontFamily: "sans-serif", anchors: { fillAt: () => "#ffffff", selected: false, hovered: -1 } };
  const hit = (dm as unknown as { hitTopmost(sp: { x: number; y: number }, touch: boolean, touchLike: boolean): unknown }).hitTopmost.bind(dm);
  const build: number[] = [];
  const paint: number[] = [];
  const frame: number[] = [];
  const hover: number[] = [];
  let shown = 0;
  let firstX: number | null = null;
  let panMoved = false;
  const probeTime = bars[BARS - 120].time;
  for (let f = 0; f < WARMUP + FRAMES; f++) {
    if (f === WARMUP) {
      measureMs = 0;
      measureCalls = 0;
    }
    // Pan: the window steps back 3 bars a frame from the newest bars. The chart applies a
    // new range only when it paints, so wait for that paint (its own frame callback runs
    // before ours), then time the drawing layer on the moved view.
    const to = BARS - 1 - f * 3;
    chart.timeScale().setVisibleLogicalRange({ from: to - WINDOW, to });
    await nextFrame();
    const x = chart.timeScale().timeToCoordinate(probeTime);
    if (firstX === null) firstX = x;
    else if (x !== firstX) panMoved = true;
    timing = true;
    const t0 = performance.now();
    const built = dm.scenes(W, H);
    const tb = performance.now();
    // Stripping (`?strip=`) is not timed: build ends before it, paint starts after it.
    const scenes = STRIP.size ? built.map((s) => ({ ...s, scene: stripped(s.scene) })) : built;
    const t1 = performance.now();
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    for (const s of scenes) drawScene(ctx, s.scene, { ...opts, anchors: { ...opts.anchors, selected: s.selected, hovered: s.hoveredAnchor } });
    ctx.restore();
    const t2 = performance.now();
    timing = false;
    hit({ x: 200 + ((f * 97) % 1200), y: 150 + ((f * 61) % 600) }, false, false);
    const t3 = performance.now();
    if (f >= WARMUP) {
      build.push(tb - t0);
      paint.push(t2 - t1);
      frame.push(tb - t0 + (t2 - t1));
      hover.push(t3 - t2);
      shown = Math.max(shown, scenes.length);
    }
  }
  dm.destroy();
  const fr = stat(frame);
  return {
    drawings: count,
    layout,
    shownScenes: shown,
    build: stat(build),
    paint: stat(paint),
    frame: fr,
    hover: stat(hover),
    fps: Math.round(1000 / Math.max(fr.median, 0.001)),
    measureMsPerFrame: +(measureMs / FRAMES).toFixed(2),
    measureCallsPerFrame: Math.round(measureCalls / FRAMES),
    panMoved,
  };
}

/** Cost per drawing of each tool: 500 of one kind, all visible, build + paint per frame divided by 500. */
async function perKind(chart: IChartApi, series: ISeriesApi<"Candlestick">, bars: Bar[]): Promise<string[]> {
  const out: string[] = [];
  const only = PARAMS.get("kinds")?.split(",") as DrawingKind[] | undefined;
  for (const kind of only ?? MIX.map(([k]) => k)) {
    const save = KINDS.splice(0, KINDS.length, kind);
    const r = await runCase(chart, series, bars, 500, "visible");
    KINDS.splice(0, KINDS.length, ...save);
    const us = (ms: number) => ((ms / 500) * 1000).toFixed(1).padStart(6);
    out.push(`${kind.padEnd(17)} build ${us(r.build.median)} us  paint ${us(r.paint.median)} us  text-measure ${us(r.measureMsPerFrame)} us per drawing`);
  }
  return out;
}

async function main(): Promise<void> {
  const el = document.getElementById("chart")!;
  const chart = createChart(el, { width: W, height: H, timeScale: { timeVisible: true } });
  const series = chart.addSeries(CandlestickSeries);
  const bars = makeBars();
  series.setData(bars);
  await nextFrame();
  const q = PARAMS;
  const quick = q.has("quick");
  const counts = q.has("kinds") ? [] : quick ? [100, 1000] : [100, 1000, 5000];
  const results: CaseResult[] = [];
  for (const layout of ["history", "visible"] as const) for (const n of counts) results.push(await runCase(chart, series, bars, n, layout));
  const kinds = quick ? [] : await perKind(chart, series, bars);
  const head = `${STRIP.size ? `paint without: ${[...STRIP].join(", ")}\n` : ""}lightweight-charts-drawing ${VERSION}, ${navigator.userAgent}\n${BARS} bars, window ${WINDOW} bars, ${W}x${H}, ${FRAMES} frames (+${WARMUP} warm-up); ms per frame, median / p95\n\n`;
  const rows = results.map(
    (r) =>
      `${String(r.drawings).padStart(5)} ${r.layout.padEnd(8)} shown ${String(r.shownScenes).padStart(5)}  build ${r.build.median.toFixed(2)} / ${r.build.p95.toFixed(2)}  paint ${r.paint.median.toFixed(2)} / ${r.paint.p95.toFixed(2)}  frame ${r.frame.median.toFixed(2)} / ${r.frame.p95.toFixed(2)}  hover ${r.hover.median.toFixed(2)} / ${r.hover.p95.toFixed(2)}  ~${r.fps} fps  text ${r.measureMsPerFrame.toFixed(2)} ms (${r.measureCallsPerFrame} calls)${r.panMoved ? "" : "  PAN DID NOT MOVE"}`,
  );
  const text = head + rows.join("\n") + (kinds.length ? "\n\nPer tool (500 of one kind, all visible), median per drawing:\n" + kinds.join("\n") : "") + "\n\nJSON " + JSON.stringify(results);
  document.getElementById("result")!.textContent = text;
  // The bench server writes it to bench/results/<out>.txt (vite.bench.config.ts).
  await fetch(`/__bench-result?out=${encodeURIComponent(q.get("out") ?? "latest")}`, { method: "POST", body: text });
}

void main();
