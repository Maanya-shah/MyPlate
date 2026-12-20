export type Val<T> = { value: T; placeholder: boolean; note?: string };

/** A confirmed, real value. */
export const real = <T,>(value: T, note?: string): Val<T> => ({ value, placeholder: false, note });

/** A SAMPLE value (fake for now). Shows a "SAMPLE" marker in the UI. */
export const ph = <T,>(value: T, note?: string): Val<T> => ({ value, placeholder: true, note });

export const isVal = (x: unknown): x is Val<unknown> =>
  !!x && typeof x === "object" && "placeholder" in x && "value" in x;

/** Recursively count placeholders anywhere in an object (for the banner). */
export function countPlaceholders(obj: unknown): number {
  if (obj && typeof obj === "object") {
    const o = obj as Record<string, unknown>;
    if ("placeholder" in o && "value" in o) return o.placeholder ? 1 : 0;
    return Object.values(o).reduce<number>((n, v) => n + countPlaceholders(v), 0);
  }
  return 0;
}
