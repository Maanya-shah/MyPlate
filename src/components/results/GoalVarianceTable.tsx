import { Fragment } from "react";
import { goals, type GoalId } from "@/data/project";
import * as calc from "@/lib/calc";
import { fmtSignedPercent } from "@/lib/format";
import { unitFormat } from "@/lib/goalFormat";
import { SectionCard } from "@/components/shared/SectionCard";
import { Val } from "@/components/shared/Val";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function GoalVarianceTable() {
  const results = calc.getGoalResults();
  const goalIds = [...new Set(results.map(r => r.goal))] as GoalId[];
  return (
    <SectionCard
      title="Goal vs. Result"
      description="Each initial goal compared with the measured result."
      figureTitle="Evaluation of key metrics: goals vs. results"
      bodyClassName="p-0"
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="min-w-[260px]">Metric</TableHead>
            <TableHead className="text-right">Initial Goal</TableHead>
            <TableHead className="text-right">Result</TableHead>
            <TableHead className="text-right">Variance</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {goalIds.map(g => (
            <Fragment key={g}>
              <TableRow className="bg-secondary hover:bg-secondary">
                <TableCell colSpan={5} className="py-2 text-sm font-semibold text-primary">
                  Goal {g}: {goals[g].name} <span className="font-normal text-muted-foreground">· {goals[g].description}</span>
                </TableCell>
              </TableRow>
              {results.filter(r => r.goal === g).map(r => {
                const f = unitFormat(r.unit);
                const v = calc.variancePct(r.actual, r.target);
                const good = r.higherIsBetter ? v.value >= 0 : v.value <= 0;
                return (
                  <TableRow key={r.metric}>
                    <TableCell className="pl-6">{r.metric}</TableCell>
                    <TableCell className="text-right tabular-nums"><Val v={r.target} format={f} /></TableCell>
                    <TableCell className="text-right font-semibold tabular-nums"><Val v={r.actual} format={f} /></TableCell>
                    <TableCell className={`text-right font-medium tabular-nums ${good ? "text-emerald-700" : "text-red-700"}`}>
                      <Val v={v} render={n => fmtSignedPercent(Number(n))} />
                    </TableCell>
                    <TableCell><StatusBadge status={calc.goalStatus(r)} /></TableCell>
                  </TableRow>
                );
              })}
            </Fragment>
          ))}
        </TableBody>
      </Table>
      <p className="border-t px-5 py-3 text-xs text-muted-foreground">
        Variance = (Result − Initial Goal) ÷ Initial Goal × 100. "% of costs covered by partners" is calculated live from the budget.
      </p>
    </SectionCard>
  );
}
