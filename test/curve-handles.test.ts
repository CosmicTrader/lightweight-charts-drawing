/**
 * Curve and double curve: every handle lies on the curve and pulls it along; curves saved with control points (before
 * fmt 2) keep their shape until a handle is dragged.
 */
import { describe, expect, it } from "vitest";
import type { Time } from "lightweight-charts";
import { applyDrag, defaultStyleFor, finishPlacement, sceneOf, type Coords, type Drawing, type Pt } from "lightweight-charts-drawing";
import { hitTestKind } from "../src/core/kinds/hit-tests";

const W = 800;
const H = 500;
const coords = {
  priceToY: (p: number) => H / 2 - (p - 100) * 5,
  yToPrice: (y: number) => 100 + (H / 2 - y) / 5,
  isLog: () => false,
  timeToX: (t: Time) => ((t as number) / 60) * 8,
  xToTime: (x: number) => (Math.round(x / 8) * 60) as Time,
  timeToBarIndex: (t: Time) => Math.round((t as number) / 60),
  barIndexToTime: (i: number) => (i * 60) as Time,
} as unknown as Coords;

const data = (p: Pt) => ({ time: coords.xToTime(p.x)!, price: coords.yToPrice(p.y)! });
const screen = (d: Drawing): Pt[] => d.points.map((p) => ({ x: coords.timeToX(p.time)!, y: coords.priceToY(p.price)! }));
const keep = <T>(p: T) => p;

type Kind = "curve" | "double-curve";
const placed = (kind: Kind, a: Pt, b: Pt) =>
  ({ id: "c", style: defaultStyleFor(kind), ...finishPlacement(kind, [data(a), data(b)], coords, { w: W, h: H }) }) as Drawing;
const old = (kind: Kind, pts: Pt[]) => ({ id: "c", kind, style: defaultStyleFor(kind), points: pts.map(data) }) as unknown as Drawing;

function drawn(d: Drawing) {
  const scene = sceneOf(d, screen(d), { w: W, h: H, coords, selected: true });
  const path = scene.flatMap((i) => (i.t === "path" && i.stroke !== "none" ? [i.d] : []))[0];
  const line = [...path.matchAll(/[ML] (\S+) (\S+)/g)].map((m) => ({ x: Number(m[1]), y: Number(m[2]) }));
  const handles = scene.flatMap((i) => (i.t === "anchors" ? i.pts : []));
  return { line, handles, guides: scene.filter((i) => i.t === "line").length };
}
const away = (p: Pt, line: Pt[]) =>
  Math.min(...line.slice(1).map((b, i) => {
    const a = line[i];
    const len = (b.x - a.x) ** 2 + (b.y - a.y) ** 2 || 1;
    const t = Math.max(0, Math.min(1, ((p.x - a.x) * (b.x - a.x) + (p.y - a.y) * (b.y - a.y)) / len));
    return Math.hypot(p.x - a.x - t * (b.x - a.x), p.y - a.y - t * (b.y - a.y));
  }));
function drag(d: Drawing, handleIndex: number, to: Pt): Drawing {
  const from = drawn(d).handles[handleIndex];
  return applyDrag({ id: d.id, start: d, startCursor: from, startScreen: screen(d), mode: { hit: "handle", handleIndex }, active: true }, to, coords, keep)!;
}

const cases: [Kind, Drawing][] = [
  ["curve", placed("curve", { x: 160, y: 300 }, { x: 560, y: 260 })],
  ["double-curve", placed("double-curve", { x: 160, y: 300 }, { x: 640, y: 260 })],
  ["curve", old("curve", [{ x: 160, y: 300 }, { x: 400, y: 80 }, { x: 560, y: 260 }])],
  ["double-curve", old("double-curve", [{ x: 160, y: 300 }, { x: 240, y: 80 }, { x: 480, y: 440 }, { x: 640, y: 260 }])],
];

describe.each(cases.map(([kind, d]) => ({ name: `${kind}, ${d.fmt === 2 ? "new" : "saved before"}`, d })))("$name", ({ d }) => {
  const inner = d.points.slice(1, -1).map((_, i) => i + 1);

  it("shows its handles on the curve, with no guides, and they can be grabbed there", () => {
    const { line, handles, guides } = drawn(d);
    expect(guides).toBe(0);
    expect(handles).toHaveLength(d.points.length);
    handles.forEach((p, handleIndex) => {
      expect(away(p, line)).toBeLessThan(0.5);
      expect(hitTestKind(d, screen(d), p, W, H, coords)).toEqual({ hit: "handle", handleIndex });
    });
  });

  it("passes through where a handle between the ends is dropped", () => {
    for (const i of inner) {
      const to = { x: 320 + 80 * i, y: 120 };
      const after = drag(d, i, to);
      const { line, handles } = drawn(after);
      expect(handles[i]).toEqual(to);
      expect(away(to, line)).toBeLessThan(0.5);
      expect(line[0]).toEqual(screen(d)[0]);
      expect(line[line.length - 1]).toEqual(screen(d)[d.points.length - 1]);
    }
  });

  it("keeps the handles between the ends in place when an end moves", () => {
    const before = drawn(d).handles;
    const after = drag(d, 0, { x: 80, y: 400 });
    expect(after.fmt).toBe(2);
    for (const i of inner) {
      expect(Math.abs(drawn(after).handles[i].x - before[i].x)).toBeLessThanOrEqual(4); // on a whole bar
      expect(drawn(after).handles[i].y).toBeCloseTo(before[i].y);
    }
  });
});

it("a curve saved with its control point keeps its shape", () => {
  const { line } = drawn(old("curve", [{ x: 160, y: 300 }, { x: 400, y: 80 }, { x: 560, y: 260 }]));
  expect(line[16]).toEqual({ x: (160 + 2 * 400 + 560) / 4, y: (300 + 2 * 80 + 260) / 4 });
});
