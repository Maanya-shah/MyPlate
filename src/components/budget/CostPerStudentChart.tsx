import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { initiatives } from "@/data/project";
import * as calc from "@/lib/calc";
import { fmtCurrency, fmtSignedPercent } from "@/lib/format";
import { SectionCard } from "@/components/shared/SectionCard";
import { Val } from "@/components/shared/Val";

const IDS = ["w1", "w2"] as const;
const COLORS = ["hsl(var(--accent))", "hsl(var(--primary))"];

export function CostPerStudentChart() {
  const rows = IDS.map(id => ({ id, v: calc.costPerStudent(id)! }));
  const data = rows.map(r => ({
    name: initiatives.find(i => i.id === r.id)!.name.split(":")[0],
    value: Math.round(r.v.value * 100) / 100,
  }));
  const change = calc.variancePct(rows[1].v, rows[0].v);
  return (
    <SectionCard
      title="Cost per Student Trend"
      description="Workshop spending divided by attendance."
      figureTitle="Cost per student: Workshop #1 vs. Workshop #2"
    >
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 24, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
            <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
            <YAxis tickLine={false} axisLine={false} width={44} tickFormatter={v => `$${v}`} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
            <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={72} isAnimationActive={false}>
              {data.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              <LabelList dataKey="value" position="top" formatter={(v: number) => fmtCurrency(v)} style={{ fontSize: 13, fontWeight: 600, fill: "hsl(var(--foreground))" }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-3 text-sm">
        Change in cost per student:{" "}
        <strong className={change.value <= 0 ? "text-emerald-700" : "text-red-700"}>
          <Val v={change} render={n => fmtSignedPercent(Number(n))} />
        </strong>
        <span className="text-muted-foreground"> (lower is better)</span>
      </p>
    </SectionCard>
  );
}
