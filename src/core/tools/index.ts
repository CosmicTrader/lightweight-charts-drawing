/* The tools defined in one place each (definition.ts), by kind. */
import type { DrawingKind } from "../types";
import type { ToolDefinition } from "./definition";
import { LINE_TOOLS } from "./lines";
import { PANE_LINE_TOOLS } from "./pane-lines";

const TOOLS: Partial<Record<DrawingKind, ToolDefinition>> = { ...LINE_TOOLS, ...PANE_LINE_TOOLS };

/** The tool's definition, or none while it still goes through the switches. */
export const toolOf = (kind: DrawingKind): ToolDefinition | undefined => TOOLS[kind];
