import { Fragment, useState } from "react";
import { ChevronRight } from "lucide-react";
import { initiatives } from "@/data/project";
import * as calc from "@/lib/calc";
import { real } from "@/lib/placeholder";
import { cn } from "@/lib/utils";
import { SectionCard } from "@/components/shared/SectionCard";
import { Val } from "@/components/shared/Val";
import { GoalTags } from "@/components/shared/GoalTag";
import { Blank } from "@/components/shared/SampleTag";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function BudgetTable() {
  const [showPlanned, setShowPlanned] = useState(false);
  const [open, setOpen] = useState<Set<string>>(new Set());
  const toggle = (id: string) => setOpen(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });

  return (
    <SectionCard
      title="Budget by Initiative"
      description="Spending, partner support and cost per student for every initiative. Click a row to see line items."
      figureTitle="Budget breakdown by initiative"
      actions={
        <Button variant={showPlanned ? "default" : "outline"} size="sm" onClick={() => setShowPlanned(v => !v)} aria-pressed={showPlanned}>
          {showPlanned ? "Hide" : "Show"} Planned sponsors
        </Button>
      }
      bodyClassName="p-0"
    >
      <Table>
        <TableHeader className="sticky top-0 z-10 bg-card">
          <TableRow>
            <TableHead className="min-w-[220px]">Initiative</TableHead>
            <TableHead>Goal</TableHead>
            <TableHead className="text-right">Expenses</TableHead>
            <TableHead className="text-right">Sponsorship / In-Kind</TableHead>
            <TableHead className="min-w-[180px]">Partners</TableHead>
            <TableHead className="text-right">Cost per Student</TableHead>
            <TableHead className="min-w-[180px]">Notes</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {initiatives.map(i => {
            const isOpen = open.has(i.id);
            const cps = calc.costPerStudent(i.id);
            const partners = calc.initiativeSponsors(i.id, showPlanned);
            return (
              <Fragment key={i.id}>
                <TableRow className="cursor-pointer even:bg-muted/40" onClick={() => toggle(i.id)} aria-expanded={isOpen}>
                  <TableCell className="font-medium">
                    <span className="flex items-start gap-1.5">
                      <ChevronRight className={cn("mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform", isOpen && "rotate-90")} />
                      <span>
                        {i.name}
                        {i.teamFunded && <span className="mt-1 block w-fit rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">Team-funded</span>}
                      </span>
                    </span>
                  </TableCell>
                  <TableCell><GoalTags goals={i.goals} /></TableCell>
                  <TableCell className="text-right tabular-nums"><Val v={calc.initiativeExpense(i.id)} format="currency" /></TableCell>
                  <TableCell className="text-right tabular-nums"><Val v={calc.initiativeSponsorship(i.id)} format="currency" /></TableCell>
                  <TableCell className="text-sm">
                    {partners.length === 0 ? <span className="text-muted-foreground">—</span> : partners.map((s, idx) => (
                      <span key={s.id} className={cn(!calc.counts(s) && "italic text-muted-foreground")}>
                        {idx > 0 && ", "}
                        {s.name || "Sponsor TBD"}
                        {!calc.counts(s) && ` (${s.status.toLowerCase()})`}
                      </span>
                    ))}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{cps ? <Val v={cps} format="currency" /> : <span className="text-muted-foreground">—</span>}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{i.notes || "—"}</TableCell>
                </TableRow>
                {isOpen && (
                  <TableRow className="bg-secondary/40 hover:bg-secondary/40">
                    <TableCell colSpan={7} className="py-3 pl-11">
                      {i.expenses.length === 0 ? (
                        <p className="text-sm text-muted-foreground">No expenses recorded for this initiative.</p>
                      ) : (
                        <ul className="space-y-1 text-sm">
                          {i.expenses.map(e => (
                            <li key={e.item} className="flex max-w-md justify-between gap-4">
                              <span>{e.item}</span>
                              <span className="tabular-nums"><Val v={e.amount} format="currency" /></span>
                            </li>
                          ))}
                        </ul>
                      )}
                      <p className="mt-2 text-xs text-muted-foreground">
                        Attendance / reach: {i.attendance.value == null ? "—" : <Val v={i.attendance} format="number" />}
                      </p>
                    </TableCell>
                  </TableRow>
                )}
              </Fragment>
            );
          })}
          <TableRow className="bg-secondary font-semibold hover:bg-secondary">
            <TableCell>Total</TableCell>
            <TableCell />
            <TableCell className="text-right tabular-nums"><Val v={calc.totalExpenses()} format="currency" /></TableCell>
            <TableCell className="text-right tabular-nums"><Val v={calc.totalPartnerSupport()} format="currency" /></TableCell>
            <TableCell className="text-sm"><Val v={real(calc.partnerCount())} format="number" /> partners</TableCell>
            <TableCell />
            <TableCell />
          </TableRow>
        </TableBody>
      </Table>
      <p className="border-t px-5 py-3 text-xs text-muted-foreground">
        In-kind contributions valued at retail price; gift cards at face value. Sponsors marked Planned are excluded from totals.
        {" "}<Blank text="Sponsor TBD" className="not-italic" /> = sponsor name to be added.
      </p>
    </SectionCard>
  );
}
