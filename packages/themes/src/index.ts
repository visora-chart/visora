import {
  darkTokens,
  lightTokens,
  tokenToCssVars,
  tokensToCss,
  type VisoraMode,
  type VisoraTokens,
} from "@visora/tokens";

export type VisoraTheme = {
  mode: VisoraMode;
  tokens: VisoraTokens;
  cssVars: Record<string, string>;
};

export const createTheme = (
  mode: VisoraMode,
  overrides?: Partial<VisoraTokens>,
): VisoraTheme => {
  const base = mode === "dark" ? darkTokens : lightTokens;
  const merged: VisoraTokens = {
    ...base,
    ...overrides,
    colors: {
      ...base.colors,
      ...overrides?.colors,
      series: overrides?.colors?.series ?? base.colors.series,
    },
    typography: {
      ...base.typography,
      ...overrides?.typography,
    },
    spacing: {
      ...base.spacing,
      ...overrides?.spacing,
    },
    radius: {
      ...base.radius,
      ...overrides?.radius,
    },
    motion: {
      ...base.motion,
      ...overrides?.motion,
    },
  };

  return {
    mode,
    tokens: merged,
    cssVars: tokenToCssVars(merged),
  };
};

export const lightTheme = createTheme("light");
export const darkTheme = createTheme("dark");

export const themeToCss = (
  theme: VisoraTheme,
  selector?: string,
): string => {
  const defaultSelector =
    theme.mode === "dark" ? ".visora-dark" : ".visora-light, :root";
  return tokensToCss(theme.tokens, selector ?? defaultSelector);
};

export { VisoraMode, VisoraTokens };
