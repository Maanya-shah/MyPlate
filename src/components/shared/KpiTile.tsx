import type { Val as V } from "@/lib/placeholder";
import type { Fmt } from "@/lib/format";
import { Val } from "./Val";
import { StatusBadge } from "./StatusBadge";

interface Props {
  label: string;
  actual: V<number>;
  target?: V<number>;
  format: Fmt;
  higherIsBetter?: boolean;
  hint?: string;
}

/** Target vs actual tile (Overview only). */
export function KpiTile({ label, actual, target, format, higherIsBetter = true, hint }: Props) {
  const status = !target
    ? "No target"
    : (higherIsBetter ? actual.value >= target.value : actual.value <= target.value) ? "Met" : "Not Met";
  return (
    <div className="flex flex-col rounded-lg border bg-card p-5 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <StatusBadge status={status} />
      </div>
      <div className="mt-2 text-3xl font-bold tabular-nums text-foreground">
        <Val v={actual} format={format} />
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        {target ? <>Target: <Val v={target} format={format} /></> : hint ?? "No target set"}
      </p>
    </div>
  );
}
