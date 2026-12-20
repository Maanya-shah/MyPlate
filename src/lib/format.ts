import { format, parseISO } from "date-fns";

export type Fmt = "currency" | "percent" | "number" | "decimal" | "date" | "text" | "ratio";

const currencyFmt = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", currencyDisplay: "narrowSymbol" });
const numberFmt = new Intl.NumberFormat("en-CA");

export const fmtCurrency = (n: number) => currencyFmt.format(n);
export const fmtNumber = (n: number) => numberFmt.format(n);
export const fmtPercent = (n: number, digits = 1) => `${n.toFixed(digits)}%`;
export const fmtSignedPercent = (n: number, digits = 1) => `${n >= 0 ? "+" : ""}${n.toFixed(digits)}%`;
export const fmtDate = (iso: string, pattern = "MMM d, yyyy") => (iso ? format(parseISO(iso), pattern) : "");
export const fmtShortDate = (iso: string) => fmtDate(iso, "MMM d");
export const fmtRange = (a: string, b: string) => `${fmtShortDate(a)} – ${fmtDate(b)}`;

export function formatValue(v: unknown, f: Fmt = "text"): string {
  if (v === null || v === undefined || v === "") return "—";
  switch (f) {
    case "currency": return fmtCurrency(Number(v));
    case "percent": return fmtPercent(Number(v));
    case "number": return fmtNumber(Number(v));
    case "decimal": return Number(v).toFixed(1);
    case "ratio": return `${fmtCurrency(Number(v))}`;
    case "date": return fmtDate(String(v));
    default: return String(v);
  }
}
