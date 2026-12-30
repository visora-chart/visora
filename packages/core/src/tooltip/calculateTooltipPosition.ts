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
  const offset = bounds.offset ?? 12;
  const maxX = Math.max(0, bounds.containerWidth - bounds.tooltipWidth);
  const maxY = Math.max(0, bounds.containerHeight - bounds.tooltipHeight);

  // Prefer to the right of the cursor; flip left when there is no room.
  let left = anchor.x + offset;
  if (left + bounds.tooltipWidth > bounds.containerWidth) {
    left = anchor.x - bounds.tooltipWidth - offset;
  }

  // Prefer below the cursor; flip above when there is no room.
  let top = anchor.y + offset;
  if (top + bounds.tooltipHeight > bounds.containerHeight) {
    top = anchor.y - bounds.tooltipHeight - offset;
  }

  return {
    left: clamp(left, 0, maxX),
    top: clamp(top, 0, maxY),
  };
};
