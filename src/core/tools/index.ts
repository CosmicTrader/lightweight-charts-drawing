/* Every tool's definition (definition.ts), by kind. */
import type { DrawingKind } from "../types";
import type { ToolDefinition } from "./definition";
import { CHANNEL_TOOLS } from "./channels";
import { DATA_TOOLS } from "./data";
import { FIB_TOOLS } from "./fib";
import { GANN_TOOLS } from "./gann";
import { LINE_TOOLS } from "./lines";
import { MARKER_TOOLS } from "./markers";
import { MEASURE_TOOLS } from "./measures";
import { PANE_LINE_TOOLS } from "./pane-lines";
import { PATTERN_TOOLS } from "./patterns";
import { SHAPE_TOOLS } from "./shapes";
import { TEXT_TOOLS } from "./text";

const TOOLS: Record<DrawingKind, ToolDefinition> = {
  ...LINE_TOOLS,
  ...PANE_LINE_TOOLS,
  ...SHAPE_TOOLS,
  ...CHANNEL_TOOLS,
  ...FIB_TOOLS,
  ...GANN_TOOLS,
  ...PATTERN_TOOLS,
  ...MARKER_TOOLS,
  ...MEASURE_TOOLS,
  ...DATA_TOOLS,
  ...TEXT_TOOLS,
};

/** The tool's definition; none for a kind this version does not know (a drawing saved by a newer one). */
export const toolOf = (kind: DrawingKind): ToolDefinition | undefined => TOOLS[kind];
