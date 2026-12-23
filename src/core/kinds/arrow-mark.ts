/*
 * Arrow mark text box, shared by the renderer and the hit test.
 * Box = the widest line + 2 · padding (fs / 3), rounded up to an even width;
 * height = lines · ceil(fs) + 2 · padding; centred on the point, its top 20px
 * below an up arrow, its bottom 20px above a down arrow. Beside a left or
 * right arrow the box is centred on the point's height, past the stem (26px
 * from the tip). The text is hit-tested inside this box.
 */
import type { Drawing } from "../types";
import type { Pt } from "../_shared";

export type ArrowMarkDir = "up" | "down" | "left" | "right";
const DIRS: Partial<Record<Drawing["kind"], ArrowMarkDir>> = {
  "arrow-mark-up": "up",
  "arrow-mark-down": "down",
  "arrow-mark-left": "left",
  "arrow-mark-right": "right",
};
/** Where an arrow mark points; undefined for any other kind. */
export const arrowMarkDir = (kind: Drawing["kind"]): ArrowMarkDir | undefined => DIRS[kind];

/** Length (tip to the stem's end) and half width of the arrow, px. */
const LENGTH = 22;
const HALF_WIDTH = 19.5 / 2;
/** The arrow's box: its tip on the point, the body behind it. */
export function arrowMarkBounds(dir: ArrowMarkDir, c: Pt): { left: number; top: number; right: number; bottom: number } {
  switch (dir) {
    case "up":
      return { left: c.x - HALF_WIDTH, top: c.y, right: c.x + HALF_WIDTH, bottom: c.y + LENGTH };
    case "down":
      return { left: c.x - HALF_WIDTH, top: c.y - LENGTH, right: c.x + HALF_WIDTH, bottom: c.y };
    case "left":
      return { left: c.x, top: c.y - HALF_WIDTH, right: c.x + LENGTH, bottom: c.y + HALF_WIDTH };
    case "right":
      return { left: c.x - LENGTH, top: c.y - HALF_WIDTH, right: c.x, bottom: c.y + HALF_WIDTH };
  }
}

let ctx: CanvasRenderingContext2D | null = null;
function textWidth(text: string, font: string): number {
  if (!ctx) ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return text.length * 8;
  ctx.font = font;
  return ctx.measureText(text).width;
}

export type ArrowMarkTextBox = { left: number; top: number; width: number; height: number; lines: string[]; lineH: number; pad: number };

export function arrowMarkTextBox(d: Drawing, c: Pt): ArrowMarkTextBox | null {
  const text = d.text ?? "";
  const dir = arrowMarkDir(d.kind);
  if (text === "" || !dir) return null;
  const s = d.style;
  const fs = s.fontSize ?? 14;
  const pad = fs / 3;
  const lineH = Math.ceil(fs);
  const lines = text.split("\n");
  const font = `${s.italic ? "italic " : ""}${s.bold ? "bold " : ""}${fs}px ${getComputedStyle(document.body).fontFamily}`;
  let width = Math.round(Math.max(...lines.map((l) => textWidth(l, font))) + 2 * pad);
  if (width % 2) width += 1;
  const height = lines.length * lineH + 2 * pad;
  if (dir === "left" || dir === "right") {
    return { left: dir === "left" ? c.x + 26 : c.x - 26 - width, top: c.y - height / 2, width, height, lines, lineH, pad };
  }
  const top = dir === "up" ? c.y + 20 : c.y - 20 - height;
  return { left: c.x - width / 2, top, width, height, lines, lineH, pad };
}
