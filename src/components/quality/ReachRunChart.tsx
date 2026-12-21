import { CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { reachTargetPerCard, socialTotals } from "@/data/project";
import { useStore } from "@/lib/store";
import { fmtNumber } from "@/lib/format";
import { SectionCard } from "@/components/shared/SectionCard";
import { Val } from "@/components/shared/Val";

const GREEN = "hsl(var(--success))";
const RED = "hsl(var(--danger))";
const LINE = "hsl(var(--primary))";
const AMBER = "hsl(var(--warning))";

export function ReachRunChart() {
  const { mealCards } = useStore();
  const target = reachTargetPerCard.value;
  // ph(0) in project.ts means "not entered yet": leave a gap instead of plotting a fake zero.
  const notRecorded = (m: (typeof mealCards)[number]) => m.reach.placeholder && m.reach.value === 0;
  const data = mealCards.map(m => ({ week: `W${m.week}`, reach: notRecorded(m) ? null : m.reach.value }));
  const recorded = data.filter((d): d is { week: string; reach: number } => d.reach !== null);
  const sample = reachTargetPerCard.placeholder || mealCards.some(m => m.reach.placeholder && !notRecorded(m));
  const below = recorded.filter(d => d.reach < target).length;

  return (
    <SectionCard
      title="Weekly Meal Card Reach: Run Chart"
      description={<>Reach per weekly card against the target of <Val v={reachTargetPerCard} format="number" />. Red points fell below target.</>}
      figureTitle="Weekly meal card reach vs. target"
      sample={sample}
    >
      <div className="relative h-72">
        {recorded.length === 0 && (
          <div className="absolute inset-0 z-10 flex items-center justify-center">
            <p className="rounded-md border border-dashed bg-card/90 px-4 py-2 text-sm text-muted-foreground">
              Reach not recorded yet. Add Instagram Insights numbers in <code className="font-mono text-xs">project.ts</code>.
            </p>
          </div>
        )}
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 16, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
            <XAxis dataKey="week" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
            <YAxis tickLine={false} axisLine={false} width={44} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} tickFormatter={fmtNumber} />
            <Tooltip
              formatter={(v: number) => [fmtNumber(v), "Reach"]}
              contentStyle={{ borderRadius: 8, border: "1px solid hsl(var(--border))", fontSize: 12 }}
            />
            <ReferenceLine y={target} stroke={AMBER} strokeDasharray="6 4" strokeWidth={2}
              label={{ value: `Target ${fmtNumber(target)}${reachTargetPerCard.placeholder ? " (SAMPLE)" : ""}`, position: "insideTopRight", fill: "#92400e", fontSize: 11, fontWeight: 600 }} />
            <Line type="monotone" dataKey="reach" stroke={LINE} strokeWidth={2} isAnimationActive={false} connectNulls={false}
              dot={(p: { cx?: number; cy?: number; payload?: { reach: number | null }; index?: number }) =>
                p.payload?.reach == null || p.cx == null || p.cy == null
                  ? <g key={p.index} />
                  : <circle key={p.index} cx={p.cx} cy={p.cy} r={4.5} stroke="#fff" strokeWidth={1.5} fill={p.payload.reach < target ? RED : GREEN} />
              }
              activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-success" />At / above target</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-danger" />Below target ({below} of {recorded.length} recorded weeks)</span>
        <span className="flex items-center gap-1.5"><span className="inline-block w-5 border-t-2 border-dashed border-warning" />Target</span>
      </div>
      <p className="mt-3 border-t pt-3 text-sm font-medium tabular-nums">
        <Val v={socialTotals.views} format="number" /> views · <Val v={socialTotals.accountsReached} format="number" /> accounts reached · <Val v={socialTotals.cardsPublished} format="number" /> cards published
      </p>
    </SectionCard>
  );
}
