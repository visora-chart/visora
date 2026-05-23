export type VisoraMode = "light" | "dark";

export type ColorScale = {
  background: string;
  foreground: string;
  muted: string;
  border: string;
  accent: string;
  success: string;
  warning: string;
  danger: string;
  series: readonly string[];
};

export type TypographyScale = {
  fontSans: string;
  fontMono: string;
  sizeXs: string;
  sizeSm: string;
  sizeMd: string;
  sizeLg: string;
  sizeXl: string;
};

export type SpacingScale = {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
};

export type RadiusScale = {
  sm: number;
  md: number;
  lg: number;
};

export type MotionScale = {
  durationFast: number;
  durationBase: number;
  durationSlow: number;
  easingStandard: [number, number, number, number];
};

export type VisoraTokens = {
  colors: ColorScale;
  typography: TypographyScale;
  spacing: SpacingScale;
  radius: RadiusScale;
  motion: MotionScale;
};

export const lightTokens: VisoraTokens = {
  colors: {
    background: "#f7f8f4",
    foreground: "#1f2d2f",
    muted: "#6b7e83",
    border: "#ced6d8",
    accent: "#0f766e",
    success: "#15803d",
    warning: "#d97706",
    danger: "#b91c1c",
    series: ["#0f766e", "#2563eb", "#d97706", "#c2410c", "#6d28d9", "#0e7490"],
  },
  typography: {
    fontSans: "'Sora', 'Avenir Next', sans-serif",
    fontMono: "'IBM Plex Mono', 'SFMono-Regular', monospace",
    sizeXs: "0.75rem",
    sizeSm: "0.875rem",
    sizeMd: "1rem",
    sizeLg: "1.125rem",
    sizeXl: "1.5rem",
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
  },
  radius: {
    sm: 4,
    md: 8,
    lg: 12,
  },
  motion: {
    durationFast: 150,
    durationBase: 260,
    durationSlow: 420,
    easingStandard: [0.2, 0.8, 0.2, 1],
  },
};

export const darkTokens: VisoraTokens = {
  ...lightTokens,
  colors: {
    background: "#101918",
    foreground: "#e6f0ed",
    muted: "#8aa8a2",
    border: "#21403a",
    accent: "#2dd4bf",
    success: "#22c55e",
    warning: "#f59e0b",
    danger: "#ef4444",
    series: ["#2dd4bf", "#60a5fa", "#f59e0b", "#fb7185", "#a78bfa", "#22d3ee"],
  },
};

const easingToCss = (e: [number, number, number, number]) =>
  `cubic-bezier(${e.join(", ")})`;

const px = (v: number) => `${v}px`;

export const tokenToCssVars = (
  tokens: VisoraTokens,
): Record<string, string> => {
  const c = tokens.colors;
  const t = tokens.typography;
  const s = tokens.spacing;
  const r = tokens.radius;
  const m = tokens.motion;

  return {
    "--visora-bg": c.background,
    "--visora-fg": c.foreground,
    "--visora-muted": c.muted,
    "--visora-border": c.border,
    "--visora-accent": c.accent,
    "--visora-success": c.success,
    "--visora-warning": c.warning,
    "--visora-danger": c.danger,
    "--visora-series-1": c.series[0] ?? c.accent,
    "--visora-series-2": c.series[1] ?? c.series[0] ?? c.accent,
    "--visora-series-3": c.series[2] ?? c.series[0] ?? c.accent,
    "--visora-series-4": c.series[3] ?? c.series[0] ?? c.accent,
    "--visora-series-5": c.series[4] ?? c.series[0] ?? c.accent,
    "--visora-series-6": c.series[5] ?? c.series[0] ?? c.accent,
    "--visora-font-sans": t.fontSans,
    "--visora-font-mono": t.fontMono,
    "--visora-text-xs": t.sizeXs,
    "--visora-text-sm": t.sizeSm,
    "--visora-text-md": t.sizeMd,
    "--visora-text-lg": t.sizeLg,
    "--visora-text-xl": t.sizeXl,
    "--visora-space-xs": px(s.xs),
    "--visora-space-sm": px(s.sm),
    "--visora-space-md": px(s.md),
    "--visora-space-lg": px(s.lg),
    "--visora-space-xl": px(s.xl),
    "--visora-radius-sm": px(r.sm),
    "--visora-radius-md": px(r.md),
    "--visora-radius-lg": px(r.lg),
    "--visora-duration-fast": `${m.durationFast}ms`,
    "--visora-duration-base": `${m.durationBase}ms`,
    "--visora-duration-slow": `${m.durationSlow}ms`,
    "--visora-easing-standard": easingToCss(m.easingStandard),
  };
};

export const tokensToCss = (
  tokens: VisoraTokens,
  selector = ":root",
): string => {
  const vars = tokenToCssVars(tokens);
  const rules = Object.entries(vars)
    .map(([key, val]) => `  ${key}: ${val};`)
    .join("\n");
  return `${selector} {\n${rules}\n}\n`;
};

export const lightCss = tokensToCss(lightTokens, ".visora-light, :root");
export const darkCss = tokensToCss(darkTokens, ".visora-dark");

export const fullCss = `${lightCss}\n${darkCss}`;
