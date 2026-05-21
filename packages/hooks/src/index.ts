import { useEffect, useMemo, useRef, useState } from "react";

export const useReducedMotionPreference = (): boolean => {
  const [isReduced, setIsReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setIsReduced(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return isReduced;
};

export const useResizeObserver = <T extends Element>(): [
  (node: T | null) => void,
  DOMRectReadOnly | null,
] => {
  const [element, setElement] = useState<T | null>(null);
  const [rect, setRect] = useState<DOMRectReadOnly | null>(null);

  useEffect(() => {
    if (!element) {
      return;
    }
    const observer = new ResizeObserver((entries) => {
      const next = entries[0]?.contentRect;
      if (next) {
        setRect(next);
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [element]);

  return [setElement, rect];
};

export const useRafValue = (value: number): number => {
  const [animated, setAnimated] = useState(value);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const start = animated;
    const diff = value - start;
    const startAt = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - startAt) / 200, 1);
      setAnimated(start + diff * t);
      if (t < 1) {
        frameRef.current = requestAnimationFrame(tick);
      }
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [value]);

  return useMemo(() => animated, [animated]);
};
