import { useState } from "react";
import { Plus } from "lucide-react";
import { MONTHS, PRIORITIES, TASK_STATUSES, taskBoardDefaultMonth, type Month, type Priority, type TaskStatus } from "@/data/project";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Field, SelectField } from "@/components/shared/FormField";

const blank = (month: Month) => ({
  title: "", description: "", department: "", status: "Not Started" as TaskStatus,
  priority: "Medium" as Priority, month, due: "",
});

export function AddTaskDialog({ month = taskBoardDefaultMonth, departments }: { month?: Month; departments: string[] }) {
  const { addTask } = useStore();
  const [open, setOpen] = useState(false);
  const [f, setF] = useState(() => blank(month));
  const set = <K extends keyof ReturnType<typeof blank>>(k: K, v: ReturnType<typeof blank>[K]) => setF(p => ({ ...p, [k]: v }));
  const valid = f.title.trim() && f.department.trim() && f.due;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    addTask({ ...f, title: f.title.trim(), description: f.description.trim(), department: f.department.trim() });
    setF(blank(month));
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={o => { setOpen(o); if (o) setF(blank(month)); }}>
      <DialogTrigger asChild>
        <Button size="sm"><Plus className="mr-1 h-4 w-4" />Add Task</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <form onSubmit={submit} className="space-y-4">
          <DialogHeader>
            <DialogTitle>Add Task</DialogTitle>
            <DialogDescription>Saved in this browser. Use Export data (JSON) on Overview to copy it into project.ts.</DialogDescription>
          </DialogHeader>
          <Field id="t-title" label="Task *"><Input id="t-title" value={f.title} onChange={e => set("title", e.target.value)} required /></Field>
          <Field id="t-desc" label="Description"><Textarea id="t-desc" rows={2} value={f.description} onChange={e => set("description", e.target.value)} /></Field>
          <Field id="t-dept" label="Department *" hint="Department only. No personal names.">
            <Input id="t-dept" list="t-dept-list" value={f.department} onChange={e => set("department", e.target.value)} required />
            <datalist id="t-dept-list">{departments.map(d => <option key={d} value={d} />)}</datalist>
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field id="t-status" label="Status"><SelectField id="t-status" value={f.status} options={TASK_STATUSES} onChange={v => set("status", v)} /></Field>
            <Field id="t-pri" label="Priority"><SelectField id="t-pri" value={f.priority} options={PRIORITIES} onChange={v => set("priority", v)} /></Field>
            <Field id="t-month" label="Month"><SelectField id="t-month" value={f.month} options={MONTHS} onChange={v => set("month", v)} /></Field>
            <Field id="t-due" label="Due *"><Input id="t-due" type="date" value={f.due} onChange={e => set("due", e.target.value)} required /></Field>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={!valid}>Add Task</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
