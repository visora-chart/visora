export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

export const isNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);

export const uniqueBy = <T, K>(
  items: readonly T[],
  getKey: (item: T) => K,
): T[] => {
  const seen = new Set<K>();
  return items.filter((item) => {
    const key = getKey(item);
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
};

export const defined = <T>(value: T | null | undefined): value is T =>
  value !== null && value !== undefined;
