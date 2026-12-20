import { addDays, differenceInDays, eachWeekOfInterval, format, parseISO, startOfMonth, addMonths, isBefore } from "date-fns";
import { timeline, type Activity } from "@/data/project";
import { useStore } from "@/lib/store";
import { fmtDate } from "@/lib/format";
import { SectionCard } from "@/components/shared/SectionCard";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const START = parseISO(timeline.start);
const END = parseISO(timeline.end);
const TOTAL = differenceInDays(END, START) + 1; // inclusive day count
const WEEKS = eachWeekOfInterval({ start: START, end: END }, { weekStartsOn: 1 });
const LABEL_W = "minmax(190px, 240px)";

/** Left offset (%) of an ISO date's start. */
const pos = (iso: string) => (differenceInDays(parseISO(iso), START) / TOTAL) * 100;
/** Width (%) of an inclusive date span. */
const span = (a: string, b: string) => ((differenceInDays(parseISO(b), parseISO(a)) + 1) / TOTAL) * 100;

function months() {
  const out: { label: string; left: number; width: number }[] = [];
  for (let m = startOfMonth(START); isBefore(m, addDays(END, 1)); m = addMonths(m, 1)) {
    const s = isBefore(m, START) ? START : m;
    const next = addMonths(m, 1);
    const e = isBefore(END, next) ? addDays(END, 1) : next;
    out.push({ label: format(m, "MMM yyyy"), left: (differenceInDays(s, START) / TOTAL) * 100, width: (differenceInDays(e, s) / TOTAL) * 100 });
  }
  return out;
}

const TODAY_PCT = (differenceInDays(new Date(), START) / TOTAL) * 100;
const SHOW_TODAY = TODAY_PCT >= 0 && TODAY_PCT <= 100;

function GridLines() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {WEEKS.map(w => (
        <div key={w.toISOString()} className="absolute inset-y-0 border-l border-border/60" style={{ left: `${(differenceInDays(w, START) / TOTAL) * 100}%` }} />
      ))}
      {SHOW_TODAY && <div className="absolute inset-y-0 border-l-2 border-dashed border-info/70" style={{ left: `${TODAY_PCT}%` }} />}
    </div>
  );
}

function ActivityBars({ a }: { a: Activity }) {
  const slip = differenceInDays(parseISO(a.actualEnd), parseISO(a.plannedEnd));
  const solidEnd = slip > 0 ? a.plannedEnd : a.actualEnd;
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="relative h-full cursor-default" tabIndex={0} aria-label={`${a.name} timeline`}>
          {/* planned */}
          <div className="absolute top-1.5 h-2.5 rounded-[2px] border-2 border-accent/50" style={{ left: `${pos(a.plannedStart)}%`, width: `max(${span(a.plannedStart, a.plannedEnd)}%, 10px)` }} />
          {/* actual */}
          <div className="absolute top-5 h-3 rounded-sm bg-primary" style={{ left: `${pos(a.actualStart)}%`, width: `max(${span(a.actualStart, solidEnd)}%, 10px)` }} />
          {slip > 0 && (
            <>
              <div className="absolute top-5 h-3 rounded-r-sm bg-warning" style={{ left: `${pos(a.plannedEnd) + span(a.plannedEnd, a.plannedEnd)}%`, width: `${span(a.plannedEnd, a.actualEnd) - span(a.plannedEnd, a.plannedEnd)}%` }} />
              <span className="absolute top-[18px] ml-1.5 whitespace-nowrap rounded border border-warning/50 bg-warning/15 px-1 text-[10px] font-semibold leading-4 text-amber-800"
                style={{ left: `${pos(a.actualEnd) + span(a.actualEnd, a.actualEnd)}%` }}>
                +{slip} days
              </span>
            </>
          )}
        </div>
      </TooltipTrigger>
      <TooltipContent className="max-w-xs text-xs">
        <p className="font-semibold">{a.name}</p>
        <p>Planned: {fmtDate(a.plannedStart)} – {fmtDate(a.plannedEnd)}</p>
        <p>Actual: {fmtDate(a.actualStart)} – {fmtDate(a.actualEnd)}</p>
        {a.note && <p className="mt-1 text-muted-foreground">{a.note}</p>}
      </TooltipContent>
    </Tooltip>
  );
}

export function GanttChart() {
  const { milestones } = useStore();
  const today = new Date();

  return (
    <SectionCard
      title="Gantt Chart: Planned vs. Actual"
      description="Each activity shows its planned window (outline) and what actually happened (solid). Hover a bar for dates."
      figureTitle="MyPlate milestone timeline: planned vs. actual"
    >
      <div className="overflow-x-auto">
        <div className="min-w-[860px]">
          {/* Month header */}
          <div className="grid border-b pb-1" style={{ gridTemplateColumns: `${LABEL_W} 1fr` }}>
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Activity</div>
            <div className="relative h-5">
              {months().filter(m => m.width > 4).map(m => (
                <div key={m.label} className="absolute top-0 truncate border-l border-border pl-1.5 text-xs font-semibold text-muted-foreground" style={{ left: `${m.left}%`, width: `${m.width}%` }}>
                  {m.label}
                </div>
              ))}
            </div>
          </div>
          <div className="grid" style={{ gridTemplateColumns: `${LABEL_W} 1fr` }}>
            <div />
            <div className="relative h-4 text-[10px] text-muted-foreground">
              {WEEKS.map((w, i) => i % 2 === 0 && differenceInDays(w, START) / TOTAL < 0.97 && (
                <span key={w.toISOString()} className="absolute pl-1" style={{ left: `${(differenceInDays(w, START) / TOTAL) * 100}%` }}>{format(w, "d")}</span>
              ))}
            </div>
          </div>

          {/* Rows */}
          {milestones.map(m => (
            <div key={m.id}>
              <div className="grid border-t" style={{ gridTemplateColumns: `${LABEL_W} 1fr` }}>
                <div className="py-2 pr-3 text-sm font-semibold">M{m.number}: {m.name}</div>
                <div className="relative">
                  <GridLines />
                  <div className="absolute top-1/2 h-2 -translate-y-1/2 rounded-sm border-x-2 border-t-2 border-foreground/60" style={{ left: `${pos(m.plannedStart)}%`, width: `${span(m.plannedStart, m.plannedEnd)}%` }} />
                </div>
              </div>
              {m.activities.map(a => (
                <div key={a.name} className="grid even:bg-muted/30" style={{ gridTemplateColumns: `${LABEL_W} 1fr` }}>
                  <div className="py-2 pl-4 pr-3 text-sm text-muted-foreground">{a.name}</div>
                  <div className="relative h-10">
                    <GridLines />
                    <ActivityBars a={a} />
                  </div>
                </div>
              ))}
            </div>
          ))}

          {/* Today marker row overlay */}
          {SHOW_TODAY && (
            <div className="grid" style={{ gridTemplateColumns: `${LABEL_W} 1fr` }}>
              <div />
              <div className="relative h-5 border-t">
                <div className="absolute top-0 -translate-x-1/2 whitespace-nowrap rounded-b bg-info px-1.5 text-[10px] font-semibold text-white" style={{ left: `${TODAY_PCT}%` }}>
                  Today · {format(today, "MMM d")}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5"><span className="inline-block h-2.5 w-6 rounded-sm border-2 border-accent/50" />Planned</span>
        <span className="flex items-center gap-1.5"><span className="inline-block h-2.5 w-6 rounded-sm bg-primary" />Actual</span>
        <span className="flex items-center gap-1.5"><span className="inline-block h-2.5 w-6 rounded-sm bg-warning" />Schedule change</span>
        <span className="flex items-center gap-1.5"><span className="inline-block h-2 w-6 border-x-2 border-t-2 border-foreground/60" />Milestone window</span>
        {SHOW_TODAY && <span className="flex items-center gap-1.5"><span className="inline-block h-3 border-l-2 border-dashed border-info/70" />Today</span>}
      </div>
      <p className="sr-only">Timeline from {fmtDate(timeline.start)} to {fmtDate(timeline.end)}.</p>
    </SectionCard>
  );
}
