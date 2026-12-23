/*
 * The text tools (text, note, pin, comment, price note, signpost, callout), the
 * table and the image: a press is tested on the boxes as drawn, from the same
 * layouts (kinds/text-tools.ts and its neighbours). Their scenes are in
 * scene/text-tools.ts.
 */
import { endpointHit, handleHitRadius, hitSlopExtra, hitTolerance, type HitResult, type Pt } from "../_shared";
import { BLUE } from "../defaults";
import { inBox, inRect } from "../kinds/hit-helpers";
import { imageAnchors, imageBox } from "../kinds/images";
import { priceNoteLabel } from "../kinds/price-note";
import { signpostLayout } from "../kinds/signpost";
import { tableAnchors, tableEdgeIndex, tableHitCell, tableLayout } from "../kinds/table";
import { calloutLayout, commentLayout, noteLayout, pinLayout, textToolLayout } from "../kinds/text-tools";
import {
  sceneCallout, sceneComment, sceneImage, scenePin, scenePriceNote, sceneSignpost, sceneTable, sceneTextNote, sceneTextTool,
} from "../scene/text-tools";
import type { Drawing } from "../types";
import type { HitContext, ToolDefinition } from "./definition";
import { afterAnchors, BODY, onLines } from "./press";

const near = (a: Pt, b: Pt, radius: number): boolean => Math.hypot(a.x - b.x, a.y - b.y) <= radius;

/** Text: its box; while it wraps and is selected, the middle of the right side sets the width (handle 1). */
function textHit(d: Drawing, pts: Pt[], cursor: Pt, { coords, selected }: HitContext): HitResult | null {
  const { box } = textToolLayout(d, pts[0], coords);
  if (selected && d.style.wordWrap) {
    const handle = endpointHit([pts[0], { x: box.left + box.width, y: box.top + box.height / 2 }], cursor);
    if (handle?.hit === "handle" && handle.handleIndex === 1) return handle;
  }
  return inBox(cursor, box) ? BODY : null;
}

/** Note: the leader line and the label's box. */
function noteHit(d: Drawing, [a, b]: Pt[], cursor: Pt, { coords }: HitContext): HitResult | null {
  if (!b) return null;
  return onLines([[a, b]], cursor, hitTolerance()) || inBox(cursor, noteLayout(d, d.style, a, b, coords).box) ? BODY : null;
}

/** Pin: the marker, and its card while it shows. */
function pinHit(d: Drawing, pts: Pt[], cursor: Pt, { w, coords, selected }: HitContext): HitResult | null {
  const card = pinLayout(d, pts[0], w, coords);
  const { left, top, right, bottom } = card.marker;
  return inRect(cursor, left, top, right, bottom) || (selected && inBox(cursor, card)) ? BODY : null;
}

const commentHit = (d: Drawing, pts: Pt[], cursor: Pt, { coords }: HitContext): HitResult | null =>
  inBox(cursor, commentLayout(d, pts[0], coords).l.box) ? BODY : null;

/** Price note: the line, and the price label at the second point. */
function priceNoteHit(d: Drawing, pts: Pt[], cursor: Pt, { coords }: HitContext): HitResult | null {
  if (pts[1] && onLines([[pts[0], pts[1]]], cursor, hitTolerance())) return BODY;
  const digits = Math.max(0, Math.min(8, Math.round(-Math.log10(coords?.pipSize() ?? 0.01))));
  const box = priceNoteLabel(d, pts, digits, coords)?.box;
  return box && inBox(cursor, box) ? BODY : null;
}

/** Signpost: the label's point (its handle), the pole, the plate, the label. */
function signpostHit(d: Drawing, pts: Pt[], cursor: Pt, { h, coords }: HitContext): HitResult | null {
  if (!coords) return null;
  const g = signpostLayout(d, pts[0], coords, h);
  if (near(g.anchor, cursor, handleHitRadius())) return { hit: "handle", handleIndex: 0 };
  const slop = hitSlopExtra();
  // Strictly inside 3 px: the pole is thin and stands beside the bars.
  const pole = Math.hypot(cursor.x - g.x, cursor.y - Math.max(Math.min(g.poleStart, g.poleEnd), Math.min(Math.max(g.poleStart, g.poleEnd), cursor.y)));
  if (pole < 3 + slop) return BODY;
  if (d.style.showImage && near({ x: g.x, y: g.plateY }, cursor, 38 + slop)) return BODY;
  return inBox(cursor, g.l.box) ? BODY : null;
}

/** Callout: the point it speaks from; while it wraps and is selected, the side that sets the width (handle 1); the box. */
function calloutHit(d: Drawing, [tip, at]: Pt[], cursor: Pt, { coords, selected }: HitContext): HitResult | null {
  const c = calloutLayout(d, at, coords);
  if (near(tip, cursor, handleHitRadius())) return { hit: "handle", handleIndex: 0 };
  if (selected && c.wrap != null && near({ x: at.x + c.wrap / 2 + 10, y: at.y }, cursor, handleHitRadius())) return { hit: "handle", handleIndex: 1 };
  return inBox(cursor, { left: c.x, top: c.y, width: c.w, height: c.h }) ? BODY : null;
}

/** Table: its corners, its row and column edges while selected, then the cell pressed (for the editor in place). */
function tableHit(d: Drawing, pts: Pt[], cursor: Pt, { selected }: HitContext): HitResult | null {
  const layout = tableLayout(d, pts[0]);
  const corner = endpointHit(tableAnchors(layout), cursor);
  if (corner) return corner;
  const r = tableHitCell(layout, cursor, selected);
  if (!r) return null;
  return "edge" in r ? { hit: "handle", handleIndex: tableEdgeIndex(r.edge) } : { hit: "body", cell: r.cell };
}

/** Image: nothing until it is loaded, as nothing is drawn. */
function imageHit(d: Drawing, pts: Pt[], cursor: Pt): HitResult | null {
  const b = imageBox(d, pts[0]);
  if (!b) return null;
  return endpointHit(imageAnchors(b), cursor) ?? (inRect(cursor, b.left, b.top, b.right, b.bottom) ? BODY : null);
}

export const TEXT_TOOLS = {
  text: {
    // text annotations (inline editor on placement / double-click)
    // Text factory: blue (#2962ff) 14px, no background (rgba(41,98,255,0.25)),
    // no border (#707070), no wrap (200px).
    spec: { kind: "text", pointCount: 1, preview: "none", isBbox: false, textEditable: true, defaults: { color: BLUE, fontSize: 14, fillBackground: false, backgroundColor: BLUE, transparency: 75, drawBorder: false, borderColor: "#707070", wordWrap: false, wordWrapWidth: 200 } },
    scene: (d, pts, { coords, selected, hovered, textSelected }) => sceneTextTool(d, pts[0], textSelected ?? selected, hovered, coords),
    hit: textHit,
  },
  note: {
    // Note: anchor + text label, leader line #DBDBDB, label #DBDBDB on #2E2E2E.
    spec: { kind: "note", pointCount: 2, preview: "line", isBbox: false, textEditable: true, defaults: { color: "#dbdbdb", textColor: "#dbdbdb", backgroundColor: "#2e2e2e", fillBackground: true, fontSize: 14 } },
    scene: (d, pts, { coords, selected }) => sceneTextNote(d, pts, selected, d.style, coords),
    hit: afterAnchors(noteHit),
  },
  pin: {
    // Pin: the map pin (marker #2962FF) with a text card.
    spec: { kind: "pin", pointCount: 1, preview: "none", isBbox: false, textEditable: true, defaults: { color: "#2962ff", textColor: "#dbdbdb", fontSize: 14, fillBackground: true, backgroundColor: "#2e2e2e", transparency: 0, drawBorder: false, borderColor: "#4a4a4a" } },
    scene: (d, pts, { w, coords, selected }) => scenePin(d, pts[0], selected, w, coords),
    hit: afterAnchors(pinHit),
  },
  comment: {
    // Comment factory: white 16px text on a blue (#2962ff) balloon, blue
    // border (2px), transparency 0.
    spec: { kind: "comment", pointCount: 1, preview: "none", isBbox: false, textEditable: true, defaults: { color: BLUE, textColor: "#ffffff", fontSize: 16, backgroundColor: BLUE, borderColor: BLUE, transparency: 0 } },
    scene: (d, pts, { coords, selected }) => sceneComment(d, pts, selected, d.style, coords),
    hit: afterAnchors(commentHit),
  },
  "price-note": {
    // Price note text factory: blue (#2962ff), 14px, centre / bottom (the box
    // sits above the line).
    spec: { kind: "price-note", pointCount: 2, preview: "line", isBbox: false, textEditable: true, defaults: { color: BLUE, textColor: BLUE, fontSize: 14, horzLabelsAlign: "center", vertLabelsAlign: "bottom", priceLabelTextColor: "#ffffff", priceLabelFontSize: 12, priceLabelBackgroundColor: BLUE, priceLabelBorderColor: BLUE } },
    scene: (d, pts, { coords, selected }) => scenePriceNote(d, pts, selected, d.style, coords),
    hit: afterAnchors(priceNoteHit),
  },
  signpost: {
    // Signpost factory: 12px label, no emoji pin (plate blue #2962ff), label
    // halfway between the bar and the pane edge (position 50).
    spec: { kind: "signpost", pointCount: 1, preview: "none", isBbox: false, textEditable: true, defaults: { fontSize: 12, showImage: false, plateColor: BLUE, signpostPosition: 50 } },
    scene: (d, pts, { h, coords, selected }) => sceneSignpost(d, pts[0], coords, h, selected),
    hit: signpostHit,
  },
  callout: {
    // Callout factory: sky blue (#0097a7) border (2px) and background at
    // transparency 50, white 14px text, no wrap (200px).
    spec: { kind: "callout", pointCount: 2, preview: "line", isBbox: false, textEditable: true, defaults: { color: "#0097a7", width: 2, textColor: "#ffffff", fontSize: 14, backgroundColor: "#0097a7", transparency: 50, wordWrap: false, wordWrapWidth: 200 } },
    scene: (d, pts, { coords, selected }) => sceneCallout(d, pts, selected, d.style, coords),
    hit: calloutHit,
  },
  table: {
    // Table (dark theme factory): 3 x 3 empty cells, columns 120px, rows auto;
    // background #0F0F0F, border #575757 (the toolbar line colour), text
    // #DBDBDB 14px, left.
    spec: { kind: "table", pointCount: 1, preview: "none", isBbox: false, defaults: { color: "#575757", backgroundColor: "#0f0f0f", textColor: "#dbdbdb", fontSize: 14, horzLabelsAlign: "left" } },
    scene: (d, pts, { selected, tableUi }) => sceneTable(d, pts[0], selected, tableUi ?? null),
    hit: tableHit,
  },
  image: {
    // Image: transparency 0; the file comes from the Image dialog opened when
    // the tool is armed.
    spec: { kind: "image", pointCount: 1, preview: "none", isBbox: false, defaults: { transparency: 0 } },
    scene: (d, pts, { selected }) => sceneImage(d, pts[0], selected),
    hit: imageHit,
  },
} satisfies Record<string, ToolDefinition>;
