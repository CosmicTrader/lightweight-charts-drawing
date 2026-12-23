/** The four arrow marks: tip on the point, body behind it, text past the stem, hit where drawn. */
import { describe, expect, it } from "vitest";
import type { Time } from "lightweight-charts";
import { buildNewDrawing, defaultStyleFor, hitTestKind, sceneOf, type Drawing, type DrawingKind, type SceneItem } from "lightweight-charts-drawing";

const stubCanvas = { getContext: () => ({ measureText: (s: string) => ({ width: s.length * 7 }), font: "" }) };
(globalThis as { document?: unknown }).document ??= { createElement: () => stubCanvas, body: {} };
(globalThis as { getComputedStyle?: unknown }).getComputedStyle ??= () => ({ fontFamily: "sans-serif" });

const P = { x: 200, y: 100 };
/** The unit step from the tip into the arrow's body. */
const BODY: Record<string, [number, number]> = {
  "arrow-mark-up": [0, 1],
  "arrow-mark-down": [0, -1],
  "arrow-mark-left": [1, 0],
  "arrow-mark-right": [-1, 0],
};
const mark = (kind: DrawingKind, text?: string): Drawing => {
  const nd = buildNewDrawing(kind, [{ time: 1 as Time, price: 1 }]);
  return { ...nd, id: "a", style: defaultStyleFor(kind), text } as Drawing;
};
const scene = (d: Drawing) => sceneOf(d, [P], { w: 800, h: 400, coords: null as never, selected: false });
const hit = (d: Drawing, x: number, y: number) => hitTestKind(d, [P], { x, y }, 800, 400, null as never, false);

describe.each(Object.keys(BODY) as DrawingKind[])("%s", (kind) => {
  const [dx, dy] = BODY[kind];
  it("draws the tip on the point and 22 px of arrow behind it", () => {
    const path = scene(mark(kind)).find((i) => i.t === "path") as Extract<SceneItem, { t: "path" }>;
    const n = [...path.d.matchAll(/-?\d+(?:\.\d+)?/g)].map(Number);
    const along = n.flatMap((_, i) => (i % 2 ? [] : [(n[i] - P.x) * dx + (n[i + 1] - P.y) * dy]));
    expect(n.slice(0, 2)).toEqual([P.x, P.y]);
    expect([Math.min(...along), Math.max(...along)]).toEqual([0, 22]);
  });
  it("is hit on its body and not on the far side of the tip", () => {
    expect(hit(mark(kind), P.x + dx * 19, P.y + dy * 19)?.hit).toBe("body");
    expect(hit(mark(kind), P.x - dx * 19, P.y - dy * 19)).toBeNull();
  });
  it("puts its text past the stem, and the text is hit", () => {
    const d = mark(kind, "swing");
    const t = scene(d).find((i) => i.t === "text") as Extract<SceneItem, { t: "text" }>;
    expect((t.x - P.x) * dx + (t.y - P.y) * dy).toBeGreaterThan(dy < 0 ? 0 : 19);
    expect(hit(d, t.x, t.y + 4)?.hit).toBe("body");
  });
});
