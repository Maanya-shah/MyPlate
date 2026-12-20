import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Download } from "lucide-react";
import { socialTotals, taskBoardDefaultMonth, TASK_STATUSES, team, tasksAreSample } from "@/data/project";
import * as calc from "@/lib/calc";
import { useStore } from "@/lib/store";
import { useShot } from "@/lib/shot";
import { fmtRange } from "@/lib/format";
import { statusTone, toneDot } from "@/lib/tone";
import { cn } from "@/lib/utils";
import { KpiTile } from "@/components/shared/KpiTile";
import { SectionCard } from "@/components/shared/SectionCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Val } from "@/components/shared/Val";
import { Blank } from "@/components/shared/SampleTag";
import { Button } from "@/components/ui/button";

const byMetric = (m: string) => calc.getGoalResults().find(r => r.metric === m)!;

export function OverviewTab() {
  const { milestones, issues, tasks, exportData } = useStore();
  const shot = useShot();
  const results = calc.getGoalResults();
  const coverageRow = results.find(r => r.metric.startsWith("% of costs"))!;
  const accounts = byMetric("Accounts reached");
  const trained = byMetric("Students trained in hands-on workshops");

  const openIssues = issues.filter(i => i.status !== "Resolved");
  const resolved = issues.length - openIssues.length;

  const monthTasks = tasks.filter(t => t.month === taskBoardDefaultMonth);
  const taskCounts = TASK_STATUSES.map(s => ({ s, n: monthTasks.filter(t => t.status === s).length })).filter(x => x.n > 0);

  return (
    <div className="space-y-6">
      {/* Row 1: KPI tiles */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiTile label="Total Project Value" actual={calc.totalProjectValue()} format="currency" hint="Spending + in-kind contributions" />
        <KpiTile label="Costs Covered by Partners" actual={calc.coverage()} target={coverageRow.target} format="percent" />
        <KpiTile label="Accounts Reached" actual={socialTotals.accountsReached} target={accounts.target} format="number" />
        <KpiTile label="Students Trained" actual={trained.actual} target={trained.target} format="number" />
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <SectionCard title="Milestone Status" description="Checkpoint decision for each milestone." figureTitle="Milestone status summary">
          <ul className="divide-y">
            {milestones.map(m => (
              <li key={m.id} className="flex items-start justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <p className="text-sm font-medium">M{m.number}: {m.name}</p>
                  <p className="text-xs text-muted-foreground tabular-nums">{fmtRange(m.plannedStart, m.plannedEnd)}</p>
                </div>
                <StatusBadge status={m.review.decision} />
              </li>
            ))}
          </ul>
          {!shot && <Link to="/admin/schedule" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">View schedule <ArrowRight className="h-3.5 w-3.5" /></Link>}
        </SectionCard>

        <SectionCard title="Open Issues" description="Issues not yet resolved." figureTitle="Open issues summary">
          {openIssues.length === 0 ? (
            <p className="flex items-center gap-2 text-sm font-medium text-emerald-800"><CheckCircle2 className="h-4 w-4 text-success" />No open issues ✓</p>
          ) : (
            <ul className="divide-y">
              {openIssues.map(i => (
                <li key={i.id} className="flex items-start justify-between gap-3 py-2.5 first:pt-0">
                  <p className="text-sm"><span className="mr-1.5 font-mono text-xs text-muted-foreground">{i.id}</span>{i.title}</p>
                  <StatusBadge status={i.status} />
                </li>
              ))}
            </ul>
          )}
          <p className="mt-3 text-sm text-muted-foreground"><span className="font-semibold text-foreground tabular-nums">{resolved}</span> resolved of {issues.length} logged</p>
          {!shot && <Link to="/admin/issues" className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">View issue log <ArrowRight className="h-3.5 w-3.5" /></Link>}
        </SectionCard>

        <SectionCard title={`${taskBoardDefaultMonth} Tasks`} description="Task status for the current board month." figureTitle="Task status summary" sample={tasksAreSample}>
          <p className="text-3xl font-bold tabular-nums">{monthTasks.length}<span className="ml-1.5 text-sm font-normal text-muted-foreground">tasks</span></p>
          {monthTasks.length > 0 && (
            <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-muted" role="img"
              aria-label={taskCounts.map(x => `${x.n} ${x.s}`).join(", ")}>
              {taskCounts.map(x => (
                <div key={x.s} className={cn(toneDot[statusTone(x.s)], "border-r-2 border-card last:border-r-0")} style={{ width: `${(x.n / monthTasks.length) * 100}%` }} />
              ))}
            </div>
          )}
          <ul className="mt-3 space-y-1 text-sm">
            {TASK_STATUSES.map(s => {
              const n = monthTasks.filter(t => t.status === s).length;
              return (
                <li key={s} className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><span className={cn("h-2 w-2 rounded-full", toneDot[statusTone(s)])} />{s}</span>
                  <span className="tabular-nums text-muted-foreground">{n}</span>
                </li>
              );
            })}
          </ul>
          {!shot && <Link to="/admin/issues" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">View board <ArrowRight className="h-3.5 w-3.5" /></Link>}
        </SectionCard>
      </div>

      {/* Row 3 */}
      <div className="flex flex-col gap-4 rounded-lg border bg-card px-5 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm">
          <p className="font-semibold">Team</p>
          <p className="mt-0.5 text-muted-foreground">
            <Val v={team.leads} format="number" /> co-leads · <Val v={team.executivesRecruited} format="number" /> executives
            (from <Val v={team.executiveApplications} format="number" /> applications) · Departments:{" "}
            {team.departments.every(d => !d)
              ? <Blank text={`To be added (${team.departments.length})`} />
              : team.departments.map((d, i) => <span key={i}>{i > 0 && ", "}{d || <Blank />}</span>)}
          </p>
        </div>
        {!shot && (
          <Button variant="outline" onClick={exportData} className="shrink-0">
            <Download className="mr-1.5 h-4 w-4" />Export data (JSON)
          </Button>
        )}
      </div>
    </div>
  );
}
