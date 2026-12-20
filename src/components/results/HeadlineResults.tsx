import { goals, type GoalId } from "@/data/project";
import * as calc from "@/lib/calc";
import { unitFormat } from "@/lib/goalFormat";
import { Val } from "@/components/shared/Val";
import { useShot } from "@/lib/shot";

/** One banner per goal, using that goal's first metric. */
export function HeadlineResults() {
  const shot = useShot();
  const results = calc.getGoalResults();
  const ids = [...new Set(results.map(r => r.goal))] as GoalId[];
  return (
    <section aria-labelledby="headline-title">
      {shot && <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-accent">Figure: Headline results by goal</p>}
      <h2 id="headline-title" className="mb-3 text-base font-semibold">Headline Results</h2>
      <div className="space-y-3">
        {ids.map(g => {
          const r = results.find(x => x.goal === g)!;
          const f = unitFormat(r.unit);
          return (
            <div key={g} className="flex flex-col gap-3 rounded-lg border border-l-4 border-l-primary bg-card px-5 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-accent">Goal {g}: {goals[g].name}</p>
                <p className="mt-0.5 font-medium">{r.metric}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">Initial goal: <Val v={r.target} format={f} /></p>
              </div>
              <div className="text-4xl font-bold tabular-nums text-primary"><Val v={r.actual} format={f} /></div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
