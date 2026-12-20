/**
 * Off-screen skip (core/cull.ts): a drawing the runtime skips must draw
 * nothing inside the pane. Every BOUNDED kind is placed at many offsets
 * around the pane, with its default style, a text and wide levels; wherever
 * `mayReach` says no, every drawn item of its scene must lie outside.
 */
import { describe, expect, it } from "vitest";
import type { Time } from "lightweight-charts";
import {
  BOUNDED_KINDS,
  buildNewDrawing,
  OVERLAY_SPECS,
  defaultStyleFor,
  mayReach,
  sceneOf,
  type Coords,
  type Drawing,
  type DrawingKind,
  type OHLC,
  type Pt,
  type Scene,
  type SceneItem,
} from "lightweight-charts-drawing";

const stubCanvas = { getContext: () => ({ measureText: (s: string) => ({ width: s.length * 7 }), font: "" }) };
(globalThis as { document?: unknown }).document ??= {
  createElement: () => stubCanvas,
  addEventListener() {},
  removeEventListener() {},
  body: {},
};
(globalThis as { getComputedStyle?: unknown }).getComputedStyle ??= () => ({ fontFamily: "sans-serif" });

const W = 800;
const H = 500;
const SP = 8;
const MIN = 60;
const T0 = Date.UTC(2026, 0, 5) / 1000;
const N = 4000;

const bars: OHLC[] = Array.from({ length: N }, (_, i) => {
  const mid = 100 + Math.sin(i / 40) * 10;
  return { time: (T0 + i * MIN) as Time, open: mid - 0.5, high: mid + 2, low: mid - 2, close: mid + 0.5, volume: 1000 };
});

/** Bar 2000 sits at x 0; price 100 at y 250, 5 px a unit. */
const coords: Coords = {
  priceToY: (p) => H / 2 - (p - 100) * 5,
  yToPrice: (y) => 100 + (H / 2 - y) / 5,
  isLog: () => false,
  timeToX: (t) => (((t as number) - T0) / MIN - 2000) * SP,
  xToTime: (x) => (T0 + (Math.round(x / SP) + 2000) * MIN) as Time,
  barAt: (t) => bars[Math.round(((t as number) - T0) / MIN)] ?? null,
  timeToBarIndex: (t) => Math.round(((t as number) - T0) / MIN),
  barIndexToTime: (i) => (T0 + i * MIN) as Time,
  bars: () => bars,
  visibleTimeRange: () => ({ from: T0 + 2000 * MIN, to: T0 + 2100 * MIN }),
  indicatorValuesAt: () => [],
  pipSize: () => 0.01,
  addPriceLine: () => {
    throw new Error("not used");
  },
  removePriceLine: () => {},
  zoomToScreenRect: () => {},
  formatTime: (t) => new Date((t as number) * 1000).toISOString().slice(0, 16),
  timeAxis: () => ({ height: 28, width: W, fontSize: 12, fontFamily: "sans-serif" }),
  timeInfo: () => ({ timeZone: "UTC", intraday: true }),
};

/** A drawing of `kind` placed with clicks from bar `at` and price `price`, `size.x` times 6 bars and `size.y` times 3 price units
 *  apart, as the placement code stores it. */
function drawing(kind: DrawingKind, at: number, price: number, size: Size = { x: 1, y: 1 }): Drawing {
  const n = Math.max(1, OVERLAY_SPECS[kind].pointCount);
  const clicks = Array.from({ length: n }, (_, k) => ({
    time: (T0 + (at + k * 6 * size.x) * MIN) as Time,
    price: price + ((k % 2 === 0 ? 0 : 3) + k * 0.5) * size.y,
  }));
  const nd = buildNewDrawing(kind, clicks) as { points: Drawing["points"] } | null;
  const points = nd?.points ?? clicks;
  const d = { id: `dw_${kind}`, kind, points, style: defaultStyleFor(kind) } as Drawing;
  // Text only on the text tools: on every kind it would widen the skip margin and hide a margin too small.
  if (OVERLAY_SPECS[kind].textEditable) d.text = "a label of some length";
  return d;
}

/** How the groups around an item move it: translated by (dx, dy), and turned about `about` when they rotate it. */
type Move = { dx: number; dy: number; about: Pt | null; loose: boolean };
type Placed = { it: SceneItem; move: Move };

function moveOf(transform: string | undefined, outer: Move): Move {
  if (!transform) return outer;
  const tr = /translate\(\s*(-?[\d.e-]+)[\s,]+(-?[\d.e-]+)\s*\)/i.exec(transform);
  const rot = /rotate\(\s*(-?[\d.e-]+)(?:[\s,]+(-?[\d.e-]+)[\s,]+(-?[\d.e-]+))?\s*\)/i.exec(transform);
  const dx = outer.dx + (tr ? Number(tr[1]) : 0);
  const dy = outer.dy + (tr ? Number(tr[2]) : 0);
  let about = outer.about;
  if (rot && Number(rot[1]) % 360 !== 0) about = { x: Number(rot[2] ?? 0) + dx, y: Number(rot[3] ?? 0) + dy };
  return { dx, dy, about, loose: outer.loose || /scale|matrix|skew/i.test(transform) };
}

const NO_MOVE: Move = { dx: 0, dy: 0, about: null, loose: false };

function flat(s: Scene, move: Move = NO_MOVE): Placed[] {
  return s.flatMap((it) => (it.t === "group" ? flat(it.items, moveOf(it.transform, move)) : [{ it, move }]));
}

/** Points after a move: a rotation keeps them within the circle about its centre through the farthest one. */
function applyMove(pts: Pt[], m: Move): Pt[] {
  let out = pts.map((p) => ({ x: p.x + m.dx, y: p.y + m.dy }));
  if (m.about && out.length) {
    const c = m.about;
    const r = Math.max(...out.map((p) => Math.hypot(p.x - c.x, p.y - c.y)));
    out = [
      { x: c.x - r, y: c.y - r },
      { x: c.x + r, y: c.y + r },
    ];
  }
  return m.loose ? loosen(out) : out;
}

const ARGS: Record<string, number> = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7, z: 0 };

/** The points an SVG path passes through or bulges toward (control points, arc radii), absolute. */
function pathPoints(d: string): Pt[] {
  const tokens = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) ?? [];
  const out: Pt[] = [];
  let cx = 0;
  let cy = 0;
  let sx = 0;
  let sy = 0;
  let cmd = "";
  let i = 0;
  while (i < tokens.length) {
    if (/[a-zA-Z]/.test(tokens[i])) cmd = tokens[i++];
    const lower = cmd.toLowerCase();
    const rel = cmd !== cmd.toUpperCase();
    const n = ARGS[lower] ?? 0;
    if (lower === "z") {
      cx = sx;
      cy = sy;
      continue;
    }
    const a = tokens.slice(i, i + n).map(Number);
    i += n;
    const X = (v: number) => (rel ? cx + v : v);
    const Y = (v: number) => (rel ? cy + v : v);
    if (lower === "h") cx = X(a[0]);
    else if (lower === "v") cy = Y(a[0]);
    else if (lower === "a") {
      const r = Math.max(Math.abs(a[0]), Math.abs(a[1]));
      const ex = X(a[5]);
      const ey = Y(a[6]);
      out.push({ x: cx - r, y: cy - r }, { x: cx + r, y: cy + r }, { x: ex - r, y: ey - r }, { x: ex + r, y: ey + r });
      cx = ex;
      cy = ey;
    } else {
      for (let k = 0; k + 1 < n; k += 2) out.push({ x: X(a[k]), y: Y(a[k + 1]) });
      cx = X(a[n - 2]);
      cy = Y(a[n - 1]);
      if (lower === "m") {
        sx = cx;
        sy = cy;
        if (cmd === "m") cmd = "l";
        if (cmd === "M") cmd = "L";
      }
    }
    out.push({ x: cx, y: cy });
  }
  return out;
}

/** Screen points an item paints over (generous for text); none for the items that draw nothing. */
function itemPoints(it: SceneItem): Pt[] {
  switch (it.t) {
    case "line":
      return [it.a, it.b];
    case "polyline":
    case "polygon":
      return it.pts;
    case "rect":
    case "image":
      return [
        { x: it.x, y: it.y },
        { x: it.x + it.w, y: it.y + it.h },
      ];
    case "circle":
      return [
        { x: it.cx - it.r, y: it.cy - it.r },
        { x: it.cx + it.r, y: it.cy + it.r },
      ];
    case "ellipse": {
      const r = Math.max(it.rx, it.ry);
      return [
        { x: it.cx - r, y: it.cy - r },
        { x: it.cx + r, y: it.cy + r },
      ];
    }
    case "text": {
      const wide = it.text.length * it.size;
      return [
        { x: it.x - wide, y: it.y - it.size * 2 },
        { x: it.x + wide, y: it.y + it.size * 2 },
      ];
    }
    case "glyph":
      return [
        { x: it.x, y: it.y },
        { x: it.x + it.size, y: it.y + it.size },
      ];
    case "path":
      return applyMove(pathPoints(it.d), moveOf(it.transform, NO_MOVE));
    default:
      return [];
  }
}

/** A rotated or scaled item: its box grown by its own diagonal on every side. */
function loosen(pts: Pt[]): Pt[] {
  if (pts.length === 0) return pts;
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const r = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  return [
    { x: Math.min(...xs) - r, y: Math.min(...ys) - r },
    { x: Math.max(...xs) + r, y: Math.max(...ys) + r },
  ];
}

/** True when some drawn item of the scene reaches into the pane. */
function drawsInPane(scene: Scene): boolean {
  for (const { it, move } of flat(scene)) {
    const pts = applyMove(itemPoints(it), move);
    if (pts.length === 0) continue;
    const xs = pts.map((p) => p.x);
    const ys = pts.map((p) => p.y);
    if (Math.max(...xs) >= 0 && Math.min(...xs) <= W && Math.max(...ys) >= 0 && Math.min(...ys) <= H) return true;
  }
  return false;
}

const project = (d: Drawing): Pt[] =>
  d.points.map((p) => ({ x: coords.timeToX(p.time)!, y: coords.priceToY(p.price)! }));
const PANE = { x0: 0, y0: 0, x1: W, y1: H };

// Bars from 2000 - 400 to 2100 + 400 and prices far above and below the pane: near misses and far ones.
const AT = [1600, 1700, 1800, 1900, 1950, 1980, 2150, 2200, 2250, 2300, 2400, 2500];
const PRICES = [100, 100 + 120, 100 - 120, 100 + 300, 100 - 300];
// Small drawings, large ones, and tall narrow ones, whose levels past 1 (a fib's 4.236) reach farther than their
// own diagonal and the label margin.
type Size = { x: number; y: number };
const SIZES: Size[] = [
  { x: 1, y: 1 },
  { x: 10, y: 10 },
  { x: 1, y: 25 },
];

describe("off-screen skip", () => {
  const kinds = [...BOUNDED_KINDS].filter((k) => k in OVERLAY_SPECS) as DrawingKind[];

  it("covers every bounded kind the specs know", () => {
    expect(kinds.length).toBeGreaterThan(30);
  });

  it.each(kinds)("%s draws nothing in the pane wherever it is skipped", (kind) => {
    let skipped = 0;
    for (const size of SIZES)
      for (const at of AT)
        for (const price of PRICES) {
          const d = drawing(kind, at, price, size);
          const pts = project(d);
          if (mayReach(d, pts, PANE)) continue;
          skipped++;
          const scene = sceneOf(d, pts, { w: W, h: H, coords, selected: false });
          expect(drawsInPane(scene), `${kind} at bar ${at}, price ${price}, size ${size.x}x${size.y}`).toBe(false);
        }
    // Far enough away, every bounded kind is skipped: the check is not empty.
    expect(skipped).toBeGreaterThan(0);
  });

  it("never skips a kind outside the bounded list, nor an extended or anchored drawing", () => {
    const far = drawing("horizontal-line", 100, 100);
    expect(mayReach(far, project(far), PANE)).toBe(true);
    const rect = drawing("rectangle", 100, 100);
    rect.style = { ...rect.style, extendRight: true };
    expect(mayReach(rect, project(rect), PANE)).toBe(true);
    const plain = drawing("rectangle", 100, 100);
    expect(mayReach(plain, project(plain), PANE)).toBe(false);
  });
});
