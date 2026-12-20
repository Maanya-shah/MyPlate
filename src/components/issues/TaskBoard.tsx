import { useMemo, useState } from "react";
import { LayoutGrid, List } from "lucide-react";
import { MONTHS, PRIORITIES, TASK_STATUSES, taskBoardDefaultMonth, tasksAreSample, type Priority, type Task, type TaskStatus } from "@/data/project";
import { useStore } from "@/lib/store";
import { useShot } from "@/lib/shot";
import { fmtShortDate } from "@/lib/format";
import { statusTone, toneDot } from "@/lib/tone";
import { cn } from "@/lib/utils";
import { SectionCard } from "@/components/shared/SectionCard";
import { StatusSelect } from "@/components/shared/StatusSelect";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { PriorityChip } from "@/components/shared/PriorityChip";
import { Chip } from "@/components/shared/Chip";
import { ALL, FilterSelect } from "@/components/shared/FilterSelect";
import { AddTaskDialog } from "./AddTaskDialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

function Editors({ t }: { t: Task }) {
  const shot = useShot();
  if (shot) return <><StatusBadge status={t.status} priority={t.priority} /><PriorityChip priority={t.priority} /></>;
  return <><EditorStatus t={t} /><EditorPriority t={t} /></>;
}

export function TaskBoard() {
  const { tasks } = useStore();
  const shot = useShot();
  const [view, setView] = useState<"board" | "table">("board");
  const [dept, setDept] = useState(ALL);
  const [month, setMonth] = useState<string>(taskBoardDefaultMonth);

  const departments = useMemo(() => [...new Set(tasks.map(t => t.department))].sort(), [tasks]);
  const rows = tasks
    .filter(t => (dept === ALL || t.department === dept) && (month === ALL || t.month === month))
    .sort((a, b) => a.due.localeCompare(b.due));

  const monthLabel = month === ALL ? "All months" : month;

  return (
    <SectionCard
      title={`${monthLabel} Task Board`}
      description="Who is doing what, by department, with RAG-coloured status and priority. Use the dropdowns to move tasks between columns."
      figureTitle={`${month === ALL ? "Project" : month} task board`}
      sample={tasksAreSample}
      actions={<>
        <div className="flex rounded-md border p-0.5" role="group" aria-label="View">
          <button onClick={() => setView("board")} aria-pressed={view === "board"} className={cn("flex items-center gap-1 rounded px-2 py-1 text-xs font-medium", view === "board" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}><LayoutGrid className="h-3.5 w-3.5" />Board</button>
          <button onClick={() => setView("table")} aria-pressed={view === "table"} className={cn("flex items-center gap-1 rounded px-2 py-1 text-xs font-medium", view === "table" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}><List className="h-3.5 w-3.5" />Table</button>
        </div>
        <FilterSelect label="Dept" value={dept} options={departments} onChange={setDept} />
        <FilterSelect label="Month" value={month} options={MONTHS} onChange={setMonth} />
        <AddTaskDialog month={month === ALL ? taskBoardDefaultMonth : (month as Task["month"])} departments={departments} />
      </>}
      bodyClassName={view === "table" ? "p-0" : undefined}
    >
      {view === "board" ? (
        <div className="overflow-x-auto">
          <div className="grid min-w-[900px] grid-cols-5 gap-3">
            {TASK_STATUSES.map(s => {
              const col = rows.filter(t => t.status === s);
              return (
                <div key={s} className="flex flex-col rounded-lg bg-muted/60 p-2">
                  <div className="mb-2 flex items-center justify-between px-1">
                    <span className="flex items-center gap-1.5 text-xs font-semibold">
                      <span className={cn("h-2 w-2 rounded-full", toneDot[statusTone(s)])} aria-hidden />{s}
                    </span>
                    <span className="rounded-full bg-card px-1.5 text-[11px] font-medium text-muted-foreground tabular-nums">{col.length}</span>
                  </div>
                  <div className="flex flex-1 flex-col gap-2">
                    {col.length === 0 && <p className="px-1 py-3 text-center text-xs text-muted-foreground/70">No tasks</p>}
                    {col.map(t => (
                      <article key={t.id} className="rounded-md border bg-card p-3 shadow-sm">
                        <h3 className="text-sm font-semibold leading-snug">{t.title}</h3>
                        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{t.description}</p>
                        <div className="mt-2 flex flex-wrap items-center gap-1"><Chip>{t.department}</Chip></div>
                        <div className="mt-2 flex flex-wrap items-center gap-1"><Editors t={t} /></div>
                        <p className="mt-2 text-[11px] text-muted-foreground tabular-nums">Due {fmtShortDate(t.due)}</p>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <Table>
          <TableHeader className="sticky top-0 z-10 bg-card">
            <TableRow>
              <TableHead className="min-w-[180px]">Task</TableHead>
              <TableHead className="min-w-[240px]">Description</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead className="text-right">Due</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 && <TableRow><TableCell colSpan={6} className="py-8 text-center text-muted-foreground">No tasks match these filters.</TableCell></TableRow>}
            {rows.map(t => (
              <TableRow key={t.id} className="even:bg-muted/40">
                <TableCell className="font-medium">{t.title}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{t.description}</TableCell>
                <TableCell><Chip>{t.department}</Chip></TableCell>
                <TableCell>{shot ? <StatusBadge status={t.status} priority={t.priority} /> : <EditorStatus t={t} />}</TableCell>
                <TableCell>{shot ? <PriorityChip priority={t.priority} /> : <EditorPriority t={t} />}</TableCell>
                <TableCell className="whitespace-nowrap text-right tabular-nums">{fmtShortDate(t.due)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </SectionCard>
  );
}

function EditorStatus({ t }: { t: Task }) {
  const { updateTask } = useStore();
  return <StatusSelect<TaskStatus> value={t.status} options={TASK_STATUSES} priority={t.priority} onChange={s => updateTask(t.id, { status: s })} label={`Status for ${t.title}`} />;
}
function EditorPriority({ t }: { t: Task }) {
  const { updateTask } = useStore();
  return <StatusSelect<Priority> kind="priority" value={t.priority} options={PRIORITIES} onChange={p => updateTask(t.id, { priority: p })} label={`Priority for ${t.title}`} />;
}
