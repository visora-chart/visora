"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { createTheme, darkTheme, lightTheme } from "@visora/themes";
import type { VisoraMode, VisoraTheme } from "@visora/themes";

const MEDIA = "(prefers-color-scheme: dark)";

function getSystemMode(): VisoraMode {
  if (typeof window === "undefined") return "light";
  return window.matchMedia(MEDIA).matches ? "dark" : "light";
}

function applyMode(mode: VisoraMode) {
  const root = document.documentElement;
  root.classList.remove("visora-light", "visora-dark");
  root.classList.add(`visora-${mode}`);
  root.style.colorScheme = mode;
}

export type ThemeContextValue = {
  mode: VisoraMode | "system";
  setMode: (mode: VisoraMode | "system") => void;
  toggle: () => void;
  theme: VisoraTheme;
  resolvedTheme: VisoraTheme;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export type ThemeProviderProps = {
  children: ReactNode;
  defaultMode?: VisoraMode | "system";
  storageKey?: string;
};

export const ThemeProvider = ({
  children,
  defaultMode = "system",
  storageKey = "visora-mode",
}: ThemeProviderProps) => {
  const [mode, setModeState] = useState<VisoraMode | "system">(defaultMode);
  const [systemMode, setSystemMode] = useState<VisoraMode>(getSystemMode);

  useEffect(() => {
    const stored = localStorage.getItem(storageKey) as
      | VisoraMode
      | "system"
      | null;
    if (stored === "light" || stored === "dark" || stored === "system") {
      setModeState(stored);
    }
  }, [storageKey]);

  useEffect(() => {
    const mq = window.matchMedia(MEDIA);
    const handler = (e: MediaQueryListEvent) =>
      setSystemMode(e.matches ? "dark" : "light");
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const resolvedMode: VisoraMode =
    mode === "system" ? systemMode : mode;

  useEffect(() => {
    applyMode(resolvedMode);
  }, [resolvedMode]);

  const setMode = useCallback(
    (next: VisoraMode | "system") => {
      setModeState(next);
      localStorage.setItem(storageKey, next);
    },
    [storageKey],
  );

  const toggle = useCallback(() => {
    setMode(resolvedMode === "dark" ? "light" : "dark");
  }, [resolvedMode, setMode]);

  const theme = useMemo(
    () => (resolvedMode === "dark" ? darkTheme : lightTheme),
    [resolvedMode],
  );

  const resolvedTheme = useMemo(
    () =>
      resolvedMode === "dark"
        ? createTheme("dark")
        : createTheme("light"),
    [resolvedMode],
  );

  const value = useMemo(
    () => ({ mode, setMode, toggle, theme, resolvedTheme }),
    [mode, setMode, toggle, theme, resolvedTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextValue => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a <ThemeProvider>");
  }
  return ctx;
};
