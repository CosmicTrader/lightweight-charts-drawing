import { describe, expect, it } from "vitest";
import type { Time } from "lightweight-charts";
import { barsBetween } from "../src/core/kinds/data-series";
import type { OHLC } from "../src/core/coords";

const bar = (time: Time): OHLC => ({ time, open: 1, high: 1, low: 1, close: 1 }) as OHLC;
const times = (bars: OHLC[]) => bars.map((b) => b.time);

describe("barsBetween", () => {
  // Uneven steps: sessions with gaps between them.
  const bars = [60, 120, 180, 600, 660, 900].map((t) => bar(t as Time));

  it("takes the bars a plain filter takes, for every pair of ends, in either order", () => {
    for (let a = 0; a <= 960; a += 30) {
      for (let b = 0; b <= 960; b += 30) {
        const want = bars.filter((x) => (x.time as number) >= Math.min(a, b) && (x.time as number) <= Math.max(a, b));
        expect(times(barsBetween(bars, a, b))).toEqual(times(want));
      }
    }
  });

  it("reads days written as text", () => {
    const days = ["2026-01-01", "2026-01-02", "2026-01-05"].map((t) => bar(t as Time));
    expect(times(barsBetween(days, Date.UTC(2026, 0, 2) / 1000, Date.UTC(2026, 0, 6) / 1000))).toEqual(["2026-01-02", "2026-01-05"]);
  });

  it("is empty without bars", () => {
    expect(barsBetween([], 0, 100)).toEqual([]);
  });
});
