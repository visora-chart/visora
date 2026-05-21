import { clamp } from "@visora/utils";
import type { TooltipAnchor, TooltipPosition } from "../types/chart";

export type TooltipBounds = {
  containerWidth: number;
  containerHeight: number;
  tooltipWidth: number;
  tooltipHeight: number;
  offset?: number;
};

export const calculateTooltipPosition = (
  anchor: TooltipAnchor,
  bounds: TooltipBounds,
): TooltipPosition => {
  const offset = bounds.offset ?? 10;
  const preferredLeft = anchor.x + offset;
  const preferredTop = anchor.y - bounds.tooltipHeight - offset;

  return {
    left: clamp(
      preferredLeft,
      0,
      Math.max(0, bounds.containerWidth - bounds.tooltipWidth),
    ),
    top: clamp(
      preferredTop,
      0,
      Math.max(0, bounds.containerHeight - bounds.tooltipHeight),
    ),
  };
};
