import { describe, expect, it } from "vitest";
import type { Time } from "lightweight-charts";
import { defaultStyleFor, OVERLAY_SPECS, sceneOf, type Drawing, type DrawingKind, type DrawingStyle, type Pt } from "lightweight-charts-drawing";
import { hitTestKind } from "../src/core/kinds/hit-tests";
import { toolOf } from "../src/core/tools";

const stubCanvas = { getContext: () => ({ measureText: (s: string) => ({ width: s.length * 7 }), font: "" }) };
(globalThis as { document?: unknown }).document ??= { createElement: () => stubCanvas, addEventListener() {}, removeEventListener() {}, body: {} };
(globalThis as { getComputedStyle?: unknown }).getComputedStyle ??= () => ({ fontFamily: "sans-serif" });

const W = 800;
const H = 500;
const pts: Pt[] = [{ x: 300, y: 250 }, { x: 500, y: 250 }];
const drawing = (kind: DrawingKind, style: Partial<DrawingStyle>): Drawing =>
  ({ id: "x", kind, points: pts.map((p) => ({ time: p.x as Time, price: p.y })), style: { ...defaultStyleFor(kind), ...style } }) as Drawing;

/** How far the tool's line is drawn, each way. */
function drawn(d: Drawing): { left: boolean; right: boolean } {
  const line = sceneOf(d, pts, { w: W, h: H, coords: null, selected: false }).find((i) => i.t === "line");
  if (line?.t !== "line") throw new Error("no line");
  return { left: line.a.x < 0, right: line.b.x > W };
}
/** Where a press off the points takes it. */
const grabbed = (d: Drawing) => ({
  left: hitTestKind(d, pts, { x: 100, y: 250 }, W, H, null) !== null,
  right: hitTestKind(d, pts, { x: 700, y: 250 }, W, H, null) !== null,
});

describe("the two-point line tools", () => {
  const kinds = ["trend-line", "ray", "extended-line", "info-line", "arrow", "trend-angle"] as const;

  it("are grabbed exactly where they are drawn, by default, by flag, and saved without the flags", () => {
    const flags: Partial<DrawingStyle>[] = [
      {}, { extendLeft: undefined, extendRight: undefined }, { extendLeft: true, extendRight: false }, { extendLeft: false, extendRight: true }, { extendLeft: false, extendRight: false },
    ];
    for (const kind of kinds) for (const f of flags) expect([kind, f, grabbed(drawing(kind, f))]).toEqual([kind, f, drawn(drawing(kind, f))]);
  });

  it("extend by their own rule when a saved drawing has no flags", () => {
    const bare = { extendLeft: undefined, extendRight: undefined };
    expect(kinds.map((k) => drawn(drawing(k, bare)))).toEqual([
      { left: false, right: false }, { left: false, right: true }, { left: true, right: true },
      { left: false, right: false }, { left: false, right: false }, { left: false, right: false },
    ]);
  });

  it("keep their place in the specs table", () => {
    for (const kind of kinds) expect(OVERLAY_SPECS[kind]).toMatchObject({ kind, pointCount: 2, preview: "line", isBbox: false });
  });
});

describe("the registry of tools", () => {
  it("holds every tool of the specs table once, under its own kind", () => {
    for (const [kind, spec] of Object.entries(OVERLAY_SPECS)) {
      expect(spec.kind).toBe(kind);
      expect(toolOf(spec.kind)?.spec).toBe(spec);
    }
  });

  it("draws and hits nothing for a kind it does not know (a drawing saved by a newer version)", () => {
    const unknown = { ...drawing("trend-line", {}), kind: "not-yet" } as unknown as Drawing;
    expect(sceneOf(unknown, pts, { w: W, h: H, coords: null, selected: false })).toEqual([]);
    expect(hitTestKind(unknown, pts, pts[0], W, H, null)).toBeNull();
  });
});
