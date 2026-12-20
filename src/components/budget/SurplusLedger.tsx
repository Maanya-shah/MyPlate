import { surplusAllocations } from "@/data/project";
import * as calc from "@/lib/calc";
import { SectionCard } from "@/components/shared/SectionCard";
import { Val } from "@/components/shared/Val";
import { fmtDate } from "@/lib/format";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function SurplusLedger() {
  const allocated = calc.sum(surplusAllocations.map(a => a.amount));
  const s = calc.surplus();
  const unallocated = { value: Math.round((s.value - allocated.value) * 100) / 100, placeholder: s.placeholder || allocated.placeholder };
  return (
    <SectionCard
      title="Pooled Funds & Surplus Ledger"
      description="Monetary sponsorships are pooled; leftover funds are tracked to where they went."
      figureTitle="Pooled sponsorship and surplus allocation"
      bodyClassName="p-0"
    >
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 border-b bg-secondary/50 px-5 py-3 text-sm tabular-nums">
        <span>Monetary sponsorship <strong><Val v={calc.monetarySponsorship()} format="currency" /></strong></span>
        <span className="text-muted-foreground">−</span>
        <span>Sponsor-funded expenses <strong><Val v={calc.sponsorFundedExpenses()} format="currency" /></strong></span>
        <span className="text-muted-foreground">=</span>
        <span>Surplus <strong className="text-primary"><Val v={s} format="currency" /></strong></span>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Source</TableHead>
            <TableHead>Allocated To</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {surplusAllocations.map(a => (
            <TableRow key={a.date + a.source} className="even:bg-muted/40">
              <TableCell className="whitespace-nowrap tabular-nums">{fmtDate(a.date)}</TableCell>
              <TableCell>{a.source}</TableCell>
              <TableCell>{a.destination}</TableCell>
              <TableCell className="text-right tabular-nums"><Val v={a.amount} format="currency" /></TableCell>
            </TableRow>
          ))}
          <TableRow className="bg-secondary font-semibold hover:bg-secondary">
            <TableCell colSpan={3}>Total allocated <span className="font-normal text-muted-foreground">(unallocated: <Val v={unallocated} format="currency" />)</span></TableCell>
            <TableCell className="text-right tabular-nums"><Val v={allocated} format="currency" /></TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <p className="border-t px-5 py-3 text-xs text-muted-foreground">
        Allocation strategy: (1) reinvest in additional awareness campaigns; (2) remainder to the school Greenhouse Fund.
      </p>
    </SectionCard>
  );
}
