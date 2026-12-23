/*
 * What one drawing tool is, in one object: how it is placed and styled (its
 * spec), what it draws, and what a press on it hits. `toolOf` (index.ts) finds
 * the tools defined this way; the rest still go through the switches of
 * scene/index.ts and kinds/hit-tests.ts.
 */
import type { HitResult, Pt } from "../_shared";
import type { Coords } from "../coords";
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
