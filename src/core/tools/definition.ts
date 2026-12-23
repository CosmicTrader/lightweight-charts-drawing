/*
 * What one drawing tool is, in one object: how it is placed and styled (its
 * spec), what it draws, and what a press on it hits. `toolOf` (index.ts) finds
 * one by its kind; the specs table, the scene entry (scene/index.ts) and the hit
 * tests (kinds/hit-tests.ts) read it. So a tool's file imports only from below
 * them: `_shared`, `defaults`, `kinds/`, `scene/`; a cycle would leave the
 * registry half-built.
 */
import type { HitResult, Pt } from "../_shared";
import type { Coords } from "../coords";
import type { TableUi } from "../kinds/table";
import type { OverlaySpec } from "../specs";
import type { Drawing } from "../types";
import type { Scene } from "../scene/types";

/** What a tool's scene is drawn for. */
export type DrawContext = {
  /** Pane size in px. */
  w: number;
  h: number;
  coords: Coords | null;
  selected: boolean;
  hovered: boolean;
  /** Text tool: selected state for its outline and wrap handle (default `selected`). */
  textSelected?: boolean;
  /** Table: the host's UI state for this table (active cell, edge, editor). */
  tableUi?: TableUi | null;
};

/** What a press is tested against. */
export type HitContext = {
  w: number;
  h: number;
  coords: Coords | null;
  selected: boolean;
};

export type ToolDefinition = {
  spec: OverlaySpec;
  scene: (d: Drawing, pts: Pt[], c: DrawContext) => Scene;
  hit: (d: Drawing, pts: Pt[], cursor: Pt, c: HitContext) => HitResult | null;
};
