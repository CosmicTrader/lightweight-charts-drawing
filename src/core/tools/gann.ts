/*
 * The pitchforks, the pitchfan and the Gann tools: fan, box, squares. Their
 * scenes are in scene/gann.ts (the pitchfan's in scene/fib.ts).
 */
import { hitTolerance, strokeTolerance, type HitResult, type Pt } from "../_shared";
import {
  GANN_ARC_DEFAULTS, GANN_BOX_LEVEL_DEFAULTS, GANN_FAN_DEFAULTS, GANN_FAN_LEVEL_DEFAULTS, GANN_LEVEL_DEFAULTS, PITCHFAN_LEVEL_DEFAULTS,
  PITCHFORK_LEVEL_DEFAULTS,
} from "../defaults";
import { gannBoxGeom } from "../kinds/gann-box";
import { gannFanDir } from "../kinds/gann-fan";
import { gannArcs, gannBox, gannFanLines, gannFrame, gannLevelLines } from "../kinds/gann-square";
import { background, filled, inBand, inSpan, lineTol, nearH, nearV, onEllipse } from "../kinds/hit-helpers";
import { pitchforkExtendRight, pitchforkGeom } from "../kinds/pitchfork";
import { scenePitchfan } from "../scene/fib";
import { sceneGannBox, sceneGannFan, sceneGannSquare, scenePitchfork } from "../scene/gann";
import { activeLevels } from "../scene/levels";
import type { Drawing } from "../types";
import type { HitContext, ToolDefinition } from "./definition";
import { afterAnchors, afterCorners, BODY, onLines, type Line } from "./press";

/** From `o` along `dir`, `length` px far. */
function reach(o: Pt, dir: Pt, length: number): Pt {
  const unit = Math.hypot(dir.x, dir.y) || 1;
  return { x: o.x + (dir.x / unit) * length, y: o.y + (dir.y / unit) * length };
}

/** The points k of the way from `mid` to each side, for every visible level. */
const bothSides = (mid: Pt, half: Pt, coeffs: number[]): Pt[] =>
  coeffs.flatMap((k) => [1, -1].map((sign) => ({ x: mid.x + half.x * k * sign, y: mid.y + half.y * k * sign })));

/** Pitchforks: the median, the level lines and the handle line; the bands between the outermost levels are a background
 *  hit, forward from the handle line (backward too with `extendLines`). */
function pitchforkHit(d: Drawing, pts: Pt[], cursor: Pt, { w, h }: HitContext): HitResult | null {
  const g = pitchforkGeom(d.kind, pts);
  if (!g) return null;
  const s = d.style;
  const coeffs = activeLevels(s, PITCHFORK_LEVEL_DEFAULTS).map((l) => l.coeff);
  const along = (o: Pt): Line => [s.extendLines ? reach(o, g.dir, -(w + h) * 2) : o, pitchforkExtendRight(o, g.dir, w)];
  const lines: Line[] = [along(g.pivot), [pts[1], pts[2]], ...bothSides(g.mid, g.half, coeffs).map(along)];
  if (onLines(lines, cursor, hitTolerance())) return BODY;
  if (s.fillBackground === false || !coeffs.length) return null;
  const widest = coeffs[coeffs.length - 1];
  return inBand(cursor, g.mid, { x: g.mid.x + g.dir.x, y: g.mid.y + g.dir.y }, g.half, -widest, widest, !!s.extendLines, true) ? background() : null;
}

/** Pitchfan: rays from the first point through the middle and the levels of the line joining the other two. */
function pitchfanHit(d: Drawing, pts: Pt[], cursor: Pt, { w }: HitContext): HitResult | null {
  const [o, a, b] = pts;
  if (!b) return null;
  const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  const half = { x: (b.x - a.x) / 2, y: (b.y - a.y) / 2 };
  const targets = [mid, ...bothSides(mid, half, activeLevels(d.style, PITCHFORK_LEVEL_DEFAULTS).map((l) => l.coeff))];
  const lines: Line[] = [...targets.map((t): Line => [o, reach(o, { x: t.x - o.x, y: t.y - o.y }, w * 4)]), [a, b]];
  return onLines(lines, cursor, hitTolerance()) ? BODY : null;
}

/** Gann fan: a ray from the first point per level. */
function gannFanHit(d: Drawing, pts: Pt[], cursor: Pt, { w, h }: HitContext): HitResult | null {
  const [a, b] = pts;
  const lines = activeLevels(d.style, GANN_FAN_LEVEL_DEFAULTS).map((l): Line => [a, reach(a, gannFanDir(a, b, l.coeff), (w + h) * 2)]);
  return onLines(lines, cursor, hitTolerance()) ? BODY : null;
}

/** Gann box: the price and time lines and the angles; each filled span is a background hit. */
function gannBoxHit(d: Drawing, pts: Pt[], cursor: Pt, { coords }: HitContext): HitResult | null {
  const s = d.style;
  const g = gannBoxGeom(d, pts, coords);
  const tol = strokeTolerance(s);
  const ys = g.h.map((l) => l.y);
  const xs = g.v.map((l) => l.x);
  if (ys.some((y) => nearH(cursor, y, g.left, g.right, tol)) || xs.some((x) => nearV(cursor, x, g.top, g.bottom, tol))) return BODY;
  if (onLines(g.fanLines, cursor, tol)) return BODY;
  if (s.fillBackground !== false && ys.length >= 2 && inSpan(cursor, g.left, Math.min(...ys), g.right, Math.max(...ys))) return background();
  if (s.fillVertBackground !== false && xs.length >= 2 && inSpan(cursor, Math.min(...xs), g.top, Math.max(...xs), g.bottom)) return background();
  return null;
}

/** Gann squares: the level lines, the fan lines and the arcs (quarter ellipses around the start, cut by the box);
 *  inside the widest arc is a background hit. */
function gannSquareHit(d: Drawing, pts: Pt[], cursor: Pt): HitResult | null {
  const f = gannFrame(d, pts);
  if (!f) return null;
  const s = d.style;
  const { start, end } = f;
  for (const l of gannLevelLines(f, s.gannLevels ?? GANN_LEVEL_DEFAULTS)) {
    const tol = lineTol(s, l.width);
    if (nearV(cursor, l.x, start.y, end.y, tol) || nearH(cursor, l.y, start.x, end.x, tol)) return BODY;
  }
  if (gannFanLines(f, s.gannFans ?? GANN_FAN_DEFAULTS).some((l) => onLines([[l.from, l.to]], cursor, lineTol(s, l.width)))) return BODY;
  const box = gannBox(f);
  const inBox = (tol: number) => cursor.x >= box.left - tol && cursor.x <= box.right + tol && cursor.y >= box.top - tol && cursor.y <= box.bottom + tol;
  const k = f.dx !== 0 ? Math.abs(f.dy / f.dx) : 1;
  const dx = cursor.x - start.x;
  const dy = cursor.y - start.y;
  const arcs = gannArcs(f, s.gannArcs ?? GANN_ARC_DEFAULTS);
  if (arcs.some((a) => inBox(lineTol(s, a.width)) && onEllipse(dx, dy, a.r, a.r * k, lineTol(s, a.width)))) return BODY;
  if (!filled(d) || !arcs.length || !inBox(0)) return null;
  const r = Math.max(...arcs.map((a) => a.r));
  return r > 0 && r * k > 0 && (dx / r) ** 2 + (dy / (r * k)) ** 2 <= 1 ? background() : null;
}

export const GANN_TOOLS = {
  pitchfan: {
    spec: { kind: "pitchfan", pointCount: 3, preview: "line", isBbox: false, defaults: { color: "#f23645", width: 2, levels: PITCHFAN_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
    scene: (d, pts, { w, selected }) => scenePitchfan(pts, selected, w, d.style),
    hit: afterAnchors(pitchfanHit),
  },
  pitchfork: {
    spec: { kind: "pitchfork", pointCount: 3, preview: "line", isBbox: false, defaults: { color: "#f23645", width: 2, levels: PITCHFORK_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
    scene: (d, pts, { w, selected }) => scenePitchfork(d.kind, pts, selected, w, d.style),
    hit: afterAnchors(pitchforkHit),
  },
  "schiff-pitchfork": {
    spec: { kind: "schiff-pitchfork", pointCount: 3, preview: "line", isBbox: false, defaults: { color: "#f23645", width: 2, levels: PITCHFORK_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
    scene: (d, pts, { w, selected }) => scenePitchfork(d.kind, pts, selected, w, d.style),
    hit: afterAnchors(pitchforkHit),
  },
  "modified-schiff-pitchfork": {
    spec: { kind: "modified-schiff-pitchfork", pointCount: 3, preview: "line", isBbox: false, defaults: { color: "#f23645", width: 2, levels: PITCHFORK_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
    scene: (d, pts, { w, selected }) => scenePitchfork(d.kind, pts, selected, w, d.style),
    hit: afterAnchors(pitchforkHit),
  },
  "inside-pitchfork": {
    spec: { kind: "inside-pitchfork", pointCount: 3, preview: "line", isBbox: false, defaults: { color: "#f23645", width: 2, levels: PITCHFORK_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
    scene: (d, pts, { w, selected }) => scenePitchfork(d.kind, pts, selected, w, d.style),
    hit: afterAnchors(pitchforkHit),
  },
  "gann-fan": {
    spec: { kind: "gann-fan", pointCount: 2, preview: "line", isBbox: false, defaults: { width: 2, levels: GANN_FAN_LEVEL_DEFAULTS, fillBackground: true, transparency: 80 } },
    scene: (d, pts, { w, h, selected }) => sceneGannFan(pts, selected, w, h, d.style),
    hit: afterAnchors(gannFanHit),
  },
  "gann-box": {
    // Factory: price and time levels alike, all four label sides on, both
    // backgrounds on at 80, angles off (#9C9C9C).
    spec: { kind: "gann-box", pointCount: 2, preview: "rect", isBbox: true, defaults: { color: "rgba(21, 56, 153, 0.8)", width: 2, lineStyle: "solid", levels: GANN_BOX_LEVEL_DEFAULTS, vLevels: GANN_BOX_LEVEL_DEFAULTS, showLeftLabels: true, showRightLabels: true, showTopLabels: true, showBottomLabels: true, fillBackground: true, transparency: 80, fillVertBackground: true, vertTransparency: 80, fans: { visible: false, color: "#9C9C9C" }, reverse: false } },
    scene: (d, pts, { coords, selected }) => sceneGannBox(d, pts, selected, d.style, coords),
    hit: afterCorners(gannBoxHit),
  },
  "gann-square-fixed": {
    spec: { kind: "gann-square-fixed", pointCount: 2, preview: "line", isBbox: false, defaults: { width: 2, gannLevels: GANN_LEVEL_DEFAULTS, gannFans: GANN_FAN_DEFAULTS, gannArcs: GANN_ARC_DEFAULTS, fillBackground: true, transparency: 80, reverse: false } },
    scene: (d, pts, { coords, selected }) => sceneGannSquare(d, pts, selected, d.style, coords),
    hit: afterAnchors(gannSquareHit),
  },
  "gann-square": {
    spec: { kind: "gann-square", pointCount: 2, preview: "line", isBbox: false, defaults: { width: 2, gannLevels: GANN_LEVEL_DEFAULTS, gannFans: GANN_FAN_DEFAULTS, gannArcs: GANN_ARC_DEFAULTS, fillBackground: true, transparency: 80, reverse: false, showLabels: true, labelFontSize: 12 } },
    scene: (d, pts, { coords, selected }) => sceneGannSquare(d, pts, selected, d.style, coords),
    hit: afterAnchors(gannSquareHit),
  },
} satisfies Record<string, ToolDefinition>;
