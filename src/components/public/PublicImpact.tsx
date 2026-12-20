import { BookOpen, Handshake, Megaphone, Users } from "lucide-react";
import type { ReactNode } from "react";
import { goals, initiatives, socialTotals, sponsors } from "@/data/project";
import * as calc from "@/lib/calc";
import { real } from "@/lib/placeholder";
import { fmtDate } from "@/lib/format";
import { SectionCard } from "@/components/shared/SectionCard";
import { Val } from "@/components/shared/Val";

/* All numbers come from src/data/project.ts, the same source as the admin dashboard. */
export function PublicImpact() {
  const trained = calc.getGoalResults().find(r => r.metric.startsWith("Students trained"))!;
  const partnerNames = [...new Set(sponsors.filter(calc.counts).map(s => s.name).filter(Boolean))];
  const events = initiatives.filter(i => i.id !== "app").sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Tile icon={<Megaphone className="h-5 w-5" />} label="Accounts reached" value={<Val v={socialTotals.accountsReached} format="number" />} />
        <Tile icon={<Users className="h-5 w-5" />} label="Students trained in workshops" value={<Val v={trained.actual} format="number" />} />
        <Tile icon={<BookOpen className="h-5 w-5" />} label="Weekly meal cards published" value={<Val v={socialTotals.cardsPublished} format="number" />} />
        <Tile icon={<Handshake className="h-5 w-5" />} label="Community partners" value={<Val v={real(calc.partnerCount())} format="number" />} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <SectionCard title="What we did this fall" description="Events and programs run for students." className="lg:col-span-2" bodyClassName="p-0">
          <ul className="divide-y">
            {events.map(e => (
              <li key={e.id} className="flex items-start justify-between gap-4 px-5 py-3">
                <div>
                  <p className="font-medium">{e.name}</p>
                  <p className="text-sm text-muted-foreground">{e.goals.map(g => goals[g].name).join(" · ")}</p>
                </div>
                <span className="shrink-0 text-sm tabular-nums text-muted-foreground">{fmtDate(e.date)}</span>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard title="Thank you to our partners" description="Local businesses that made this possible.">
          <ul className="flex flex-wrap gap-2">
            {partnerNames.map(n => (
              <li key={n} className="rounded-md border bg-secondary px-2.5 py-1 text-sm font-medium text-secondary-foreground">{n}</li>
            ))}
          </ul>
        </SectionCard>
      </div>
    </div>
  );
}

function Tile({ icon, label, value }: { icon: ReactNode; label: string; value: ReactNode }) {
  return (
    <div className="rounded-lg border bg-card p-5 shadow-sm">
      <span className="flex h-9 w-9 items-center justify-center rounded-md bg-secondary text-primary">{icon}</span>
      <p className="mt-3 text-3xl font-bold tabular-nums">{value}</p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
