/* The tools defined in one place each (definition.ts), by kind. */
import type { DrawingKind } from "../types";
import type { ToolDefinition } from "./definition";
import { CHANNEL_TOOLS } from "./channels";
import { FIB_TOOLS } from "./fib";
import { GANN_TOOLS } from "./gann";
import { LINE_TOOLS } from "./lines";
import { PANE_LINE_TOOLS } from "./pane-lines";
import { SHAPE_TOOLS } from "./shapes";

const TOOLS: Partial<Record<DrawingKind, ToolDefinition>> = { ...LINE_TOOLS, ...PANE_LINE_TOOLS, ...SHAPE_TOOLS, ...CHANNEL_TOOLS, ...FIB_TOOLS, ...GANN_TOOLS };

/** The tool's definition, or none while it still goes through the switches. */
export const toolOf = (kind: DrawingKind): ToolDefinition | undefined => TOOLS[kind];
