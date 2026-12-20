import { useState } from "react";
import { Plus } from "lucide-react";
import { AREAS, ISSUE_STATUSES, type Area, type IssueStatus } from "@/data/project";
import { real } from "@/lib/placeholder";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Field, SelectField } from "@/components/shared/FormField";
import { cn } from "@/lib/utils";

const RISK = ["Unknown", "Yes", "No"] as const;
const blank = () => ({
  title: "", description: "", detectedThrough: "", areas: [] as Area[], owner: "",
  response: "", result: "", status: "Open" as IssueStatus, inRiskPlan: "Unknown" as (typeof RISK)[number],
  dateIdentified: new Date().toISOString().slice(0, 10),
});

export function AddIssueDialog() {
  const { addIssue } = useStore();
  const [open, setOpen] = useState(false);
  const [f, setF] = useState(blank);
  const set = <K extends keyof ReturnType<typeof blank>>(k: K, v: ReturnType<typeof blank>[K]) => setF(p => ({ ...p, [k]: v }));
  const valid = f.title.trim() && f.areas.length > 0 && f.owner.trim();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    addIssue({
      title: f.title.trim(), description: f.description.trim(), detectedThrough: f.detectedThrough.trim(),
      areas: f.areas, owner: f.owner.trim(), response: f.response.trim(), result: real(f.result.trim()),
      status: f.status, inRiskPlan: f.inRiskPlan === "Unknown" ? null : f.inRiskPlan === "Yes",
      dateIdentified: f.dateIdentified,
    });
    setF(blank());
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm"><Plus className="mr-1 h-4 w-4" />Add Issue</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <form onSubmit={submit} className="space-y-4">
          <DialogHeader>
            <DialogTitle>Add Issue</DialogTitle>
            <DialogDescription>Saved in this browser. Use Export data (JSON) on Overview to copy it into project.ts.</DialogDescription>
          </DialogHeader>
          <Field id="i-title" label="Issue *"><Input id="i-title" value={f.title} onChange={e => set("title", e.target.value)} required /></Field>
          <Field id="i-desc" label="Description"><Textarea id="i-desc" rows={2} value={f.description} onChange={e => set("description", e.target.value)} /></Field>
          <Field id="i-det" label="Detected through" hint="Which checkpoint, metric or review surfaced it?">
            <Input id="i-det" value={f.detectedThrough} onChange={e => set("detectedThrough", e.target.value)} />
          </Field>
          <fieldset className="space-y-1.5">
            <legend className="text-sm font-medium">Area *</legend>
            <div className="flex flex-wrap gap-2">
              {AREAS.map(a => {
                const on = f.areas.includes(a);
                return (
                  <button type="button" key={a} aria-pressed={on}
                    onClick={() => set("areas", on ? f.areas.filter(x => x !== a) : [...f.areas, a])}
                    className={cn("rounded-md border px-3 py-1 text-sm", on ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-muted")}>
                    {a}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <Field id="i-owner" label="Owner *" hint="Department or role only. No personal names.">
            <Input id="i-owner" value={f.owner} onChange={e => set("owner", e.target.value)} required />
          </Field>
          <Field id="i-resp" label="Response"><Textarea id="i-resp" rows={2} value={f.response} onChange={e => set("response", e.target.value)} /></Field>
          <Field id="i-res" label="Result"><Input id="i-res" value={f.result} onChange={e => set("result", e.target.value)} /></Field>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Field id="i-status" label="Status"><SelectField id="i-status" value={f.status} options={ISSUE_STATUSES} onChange={v => set("status", v)} /></Field>
            <Field id="i-risk" label="In Risk Plan?"><SelectField id="i-risk" value={f.inRiskPlan} options={RISK} onChange={v => set("inRiskPlan", v)} /></Field>
            <Field id="i-date" label="Identified"><Input id="i-date" type="date" value={f.dateIdentified} onChange={e => set("dateIdentified", e.target.value)} /></Field>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={!valid}>Add Issue</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
