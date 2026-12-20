import * as calc from "@/lib/calc";
import { Val } from "@/components/shared/Val";
import { fmtCurrency } from "@/lib/format";
import type { Val as V } from "@/lib/placeholder";

const Stat = ({ label, v, render }: { label: string; v: V<number>; render?: (n: unknown) => string }) => (
  <div className="rounded-lg border bg-card px-4 py-3 shadow-sm">
    <p className="text-xs font-medium text-muted-foreground">{label}</p>
    <p className="mt-1 text-xl font-bold tabular-nums"><Val v={v} format="currency" render={render} /></p>
  </div>
);

export function BudgetSummary() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <Stat label="Total Expenses" v={calc.totalExpenses()} />
      <Stat label="Monetary Sponsorship" v={calc.monetarySponsorship()} />
      <Stat label="In-Kind Contributions" v={calc.inKindContributions()} />
      <Stat label="Partner Support per $1 Spent" v={calc.partnerPerDollar()} render={n => fmtCurrency(Number(n))} />
    </div>
  );
}
