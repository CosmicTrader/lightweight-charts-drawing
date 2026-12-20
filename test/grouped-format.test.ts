/**
 * Grouped English numbers come from a kept Intl format (`englishGrouped`), not
 * from `toLocaleString`, which builds a new format on every call: the text
 * must be the same character for character.
 */
import { describe, expect, it } from "vitest";
import { englishGrouped } from "../src/core/numbers";
import { timeSpanText } from "../src/core/scene/text";

const VALUES = [0, 0.004, 0.5, 1, 9.995, 12.345, 999.5, 1000, 1234.5678, 98765.4321, 1e6 + 0.125, 123456789.987, 1e15];

describe("englishGrouped", () => {
  it("writes what toLocaleString('en-US') writes, for every decimal count", () => {
    for (const digits of [0, 1, 2, 3, 4, 8]) {
      for (const v of VALUES) {
        expect(englishGrouped(v, digits)).toBe(v.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits }));
      }
    }
  });

  it("without digits writes the locale default, as n.toLocaleString('en-US')", () => {
    for (const v of [...VALUES, 1500, 36500]) expect(englishGrouped(v)).toBe(v.toLocaleString("en-US"));
  });

  it("a kept format answers again with the same text", () => {
    expect(englishGrouped(1234.5, 2)).toBe("1,234.50");
    expect(englishGrouped(1234.5, 0)).toBe("1,235");
    expect(englishGrouped(1234.5, 2)).toBe("1,234.50");
  });

  it("day counts in a time span stay grouped", () => {
    expect(timeSpanText(1500 * 86400)).toBe("1,500d");
  });
});
