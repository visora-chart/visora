import type { CartesianLayout, CartesianMargin } from "../types/chart";

export type LayoutInput = {
  width: number;
  height: number;
  margin?: Partial<CartesianMargin>;
};

const defaultMargin: CartesianMargin = {
  top: 16,
  right: 16,
  bottom: 28,
  left: 40,
};

export const computeLayout = ({
  width,
  height,
  margin,
}: LayoutInput): CartesianLayout => {
  const mergedMargin: CartesianMargin = {
    ...defaultMargin,
    ...margin,
  };

  const innerWidth = Math.max(
    0,
    width - mergedMargin.left - mergedMargin.right,
  );
  const innerHeight = Math.max(
    0,
    height - mergedMargin.top - mergedMargin.bottom,
  );

  return {
    width,
    height,
    margin: mergedMargin,
    innerWidth,
    innerHeight,
  };
};
