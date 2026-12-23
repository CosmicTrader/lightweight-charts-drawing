/*
 * Every tool's look, as pixels: one drawing of each kind in its own cell of a
 * grid, with its default style (and a text on the text tools), built by the
 * manager and painted by drawScene onto a white canvas (the chart's candles
 * are not in it). The page posts the PNG to the bench server, which writes
 * bench/results/<out>.png. With `?ref=<name>` it also compares the pixels
 * with bench/results/<name>.png and lists the cells that differ, so a change
 * meant to keep every tool's look (a faster renderer, a tool moved onto the
 * building blocks) can show it did. Each tool is also painted alone and its
 * pixels hashed, so the list names exactly the tools whose look changed,
 * whatever overlaps their cell. `?fields=extendLeft,extendRight` also lists,
 * for each boolean style field, the tools whose scene changes when it is
 * switched (the tools that honour it). Same machine and browser for both runs:
 * fonts and anti-aliasing differ between machines.
 */
import { CandlestickSeries, createChart, type Time } from "lightweight-charts";
import { buildNewDrawing, DrawingManager, drawScene, OVERLAY_SPECS, type DrawingKind } from "../src";

const W = 1600;
const H = 1260;
const COLS = 10;
const CELL_W = W / COLS;
const CELL_H = 140;
const BARS = 800;

const params = new URLSearchParams(location.search);
const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));

async function main(): Promise<void> {
  const chart = createChart(document.getElementById("chart")!, { width: W, height: H, timeScale: { visible: false }, rightPriceScale: { visible: false } });
  const series = chart.addSeries(CandlestickSeries);
  const start = Date.UTC(2026, 9, 1) / 1000;
  // A straight ramp from 100 to 200, so price maps to y the same way every run.
  const bars = Array.from({ length: BARS }, (_, i) => {
    const p = 100 + (100 * i) / (BARS - 1);
    return { time: (start + i * 60) as Time, open: p, high: p, low: p, close: p };
  });
  series.setData(bars);
  chart.timeScale().setVisibleLogicalRange({ from: 0, to: BARS - 1 });
  await nextFrame();
  await nextFrame();
  const ts = chart.timeScale();
  const timeAt = (x: number) => ts.coordinateToTime(x) as Time;
  const priceAt = (y: number) => series.coordinateToPrice(y) as number;

  const dm = new DrawingManager(chart, series, { bars: () => bars });
  const kinds = Object.keys(OVERLAY_SPECS).sort() as DrawingKind[];
  kinds.forEach((kind, i) => {
    const spec = OVERLAY_SPECS[kind];
    const x0 = (i % COLS) * CELL_W;
    const y0 = Math.floor(i / COLS) * CELL_H;
    const n = Math.max(1, spec.pointCount + (spec.variableLength ? 2 : 0));
    // Clicks zigzag across the cell, left to right.
    const clicks = Array.from({ length: n }, (_, k) => {
      const x = n === 1 ? x0 + CELL_W / 2 : x0 + CELL_W * (0.2 + (0.6 * k) / (n - 1));
      const y = n === 1 ? y0 + CELL_H / 2 : y0 + CELL_H * (k % 2 === 0 ? 0.7 : 0.3) - k * 3;
      return { time: timeAt(x), price: priceAt(y) };
    });
    const nd = buildNewDrawing(kind, clicks) as Record<string, unknown> | null;
    const d: Record<string, unknown> = { ...(nd ?? { kind, points: clicks }) };
    if (spec.textEditable) d.text = "label";
    dm.add(d as never);
  });

  const canvas = document.getElementById("paint") as HTMLCanvasElement;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);
  const opts = { fontFamily: "sans-serif", anchors: { fillAt: () => "#ffffff", selected: false, hovered: -1 } };
  for (const s of dm.scenes(W, H)) drawScene(ctx, s.scene, { ...opts, anchors: { ...opts.anchors, selected: s.selected, hovered: s.hoveredAnchor } });
  // Images and glyphs load asynchronously: give them a moment and paint again.
  await new Promise((r) => setTimeout(r, 500));
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);
  for (const s of dm.scenes(W, H)) drawScene(ctx, s.scene, { ...opts, anchors: { ...opts.anchors, selected: s.selected, hovered: s.hoveredAnchor } });

  const out = params.get("out") ?? "look";
  const lines = [`${kinds.length} tools, ${W}x${H}, cells ${CELL_W}x${CELL_H}`];
  // Each tool alone: FNV-1a over its pixels.
  const solo = document.createElement("canvas");
  solo.width = W;
  solo.height = H;
  const sc = solo.getContext("2d", { willReadFrequently: true })!;
  const hashes = new Map<string, string>();
  // The manager's drawing list swapped for one drawing at a time (bench only: `list` is private).
  const held = dm as unknown as { list: readonly unknown[] };
  const all = dm.drawings();
  for (const d of all) {
    held.list = [d];
    sc.fillStyle = "#ffffff";
    sc.fillRect(0, 0, W, H);
    for (const s of dm.scenes(W, H)) drawScene(sc, s.scene, { ...opts, anchors: { ...opts.anchors, selected: s.selected, hovered: s.hoveredAnchor } });
    const px = new Uint32Array(sc.getImageData(0, 0, W, H).data.buffer);
    let h = 0x811c9dc5;
    for (let i = 0; i < px.length; i++) h = Math.imul(h ^ px[i], 0x01000193);
    hashes.set(d.kind, (h >>> 0).toString(16).padStart(8, "0"));
  }
  held.list = all;
  // Which tools honour each boolean style field: the scene with it off and on.
  for (const field of (params.get("fields") ?? "").split(",").filter(Boolean)) {
    const honour: string[] = [];
    for (const d of all) {
      const sceneWith = (v: boolean) => {
        held.list = [{ ...d, style: { ...d.style, [field]: v } }];
        return JSON.stringify(dm.scenes(W, H).map((x) => x.scene));
      };
      if (sceneWith(false) !== sceneWith(true)) honour.push(d.kind);
    }
    held.list = all;
    lines.push(`honours ${field} (${honour.length}): ${honour.join(", ")}`);
  }
  const ref = params.get("ref");
  if (ref) {
    const img = new Image();
    img.src = `/results/${ref}.png?${Date.now()}`;
    await img.decode();
    const rc = document.createElement("canvas");
    rc.width = W;
    rc.height = H;
    const r = rc.getContext("2d")!;
    r.drawImage(img, 0, 0);
    const a = ctx.getImageData(0, 0, W, H).data;
    const b = r.getImageData(0, 0, W, H).data;
    const perCell = new Map<string, number>();
    let total = 0;
    for (let p = 0; p < W * H; p++) {
      const o = p * 4;
      if (a[o] !== b[o] || a[o + 1] !== b[o + 1] || a[o + 2] !== b[o + 2] || a[o + 3] !== b[o + 3]) {
        total++;
        const x = p % W;
        const y = Math.floor(p / W);
        const cell = kinds[Math.floor(y / CELL_H) * COLS + Math.floor(x / CELL_W)] ?? "(no cell)";
        perCell.set(cell, (perCell.get(cell) ?? 0) + 1);
      }
    }
    lines.push(`against ${ref}: ${total} pixels of the grid differ${total ? "" : " (identical)"}`);
    for (const [k, v] of [...perCell].sort((x, y) => y[1] - x[1])) lines.push(`  cell ${k.padEnd(28)} ${v}`);
    const refText = await (await fetch(`/results/${ref}.txt?${Date.now()}`)).text();
    const refHash = new Map([...refText.matchAll(/^hash (\S+) (\S+)$/gm)].map((m) => [m[1], m[2]]));
    const changed = kinds.filter((k) => refHash.get(k) !== hashes.get(k));
    lines.push(changed.length ? `tools whose own pixels changed: ${changed.join(", ")}` : "every tool's own pixels unchanged");
  }
  for (const k of kinds) lines.push(`hash ${k} ${hashes.get(k) ?? "-"}`);
  document.getElementById("result")!.textContent = lines.join("\n");
  await fetch(`/__bench-result?out=${encodeURIComponent(out)}&ext=png`, { method: "POST", body: canvas.toDataURL("image/png") });
  await fetch(`/__bench-result?out=${encodeURIComponent(out)}`, { method: "POST", body: lines.join("\n") + "\n" });
}

void main();
