import { Fragment, useState } from "react";
import { ChevronRight } from "lucide-react";
import { AREAS, ISSUE_STATUSES, type IssueStatus } from "@/data/project";
import { useStore } from "@/lib/store";
import { useShot } from "@/lib/shot";
import { fmtDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { SectionCard } from "@/components/shared/SectionCard";
import { StatusSelect } from "@/components/shared/StatusSelect";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Chip } from "@/components/shared/Chip";
import { Val } from "@/components/shared/Val";
import { Blank } from "@/components/shared/SampleTag";
import { ALL, FilterSelect } from "@/components/shared/FilterSelect";
import { AddIssueDialog } from "./AddIssueDialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function IssueLog() {
  const { issues, updateIssue } = useStore();
  const shot = useShot();
  const [area, setArea] = useState(ALL);
  const [status, setStatus] = useState(ALL);
  const [open, setOpen] = useState<Set<string>>(new Set());
  const toggle = (id: string) => setOpen(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const rows = issues.filter(i =>
    (area === ALL || i.areas.includes(area as never)) && (status === ALL || i.status === status));

  return (
    <SectionCard
      title="Issue Log"
      description="Problems found through checkpoints and data, the corrective action taken, and the result."
      figureTitle="Issue log and corrective actions"
      actions={<>
        <FilterSelect label="Area" value={area} options={AREAS} onChange={setArea} />
        <FilterSelect label="Status" value={status} options={ISSUE_STATUSES} onChange={setStatus} />
        <AddIssueDialog />
      </>}
      bodyClassName="p-0"
    >
      <Table>
        <TableHeader className="sticky top-0 z-10 bg-card">
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead className="min-w-[170px]">Issue</TableHead>
            <TableHead className="min-w-[170px]">Detected Through</TableHead>
            <TableHead>Area</TableHead>
            <TableHead>Owner</TableHead>
            <TableHead className="min-w-[230px]">Response</TableHead>
            <TableHead className="min-w-[200px]">Result</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 && (
            <TableRow><TableCell colSpan={8} className="py-8 text-center text-muted-foreground">No issues match these filters.</TableCell></TableRow>
          )}
          {rows.map(i => {
            const isOpen = open.has(i.id);
            return (
              <Fragment key={i.id}>
                <TableRow className="cursor-pointer align-top even:bg-muted/40" onClick={() => toggle(i.id)} aria-expanded={isOpen}>
                  <TableCell className="whitespace-nowrap font-mono text-xs">
                    <span className="flex items-center gap-1">
                      <ChevronRight className={cn("h-3.5 w-3.5 text-muted-foreground transition-transform", isOpen && "rotate-90")} />{i.id}
                    </span>
                  </TableCell>
                  <TableCell className="font-medium">{i.title}</TableCell>
                  <TableCell className="text-sm">{i.detectedThrough || "—"}</TableCell>
                  <TableCell><span className="flex flex-wrap gap-1">{i.areas.map(a => <Chip key={a}>{a}</Chip>)}</span></TableCell>
                  <TableCell className="whitespace-nowrap text-sm">{i.owner}</TableCell>
                  <TableCell className="text-sm">{i.response || <Blank />}</TableCell>
                  <TableCell className="text-sm">
                    {i.result.value ? <Val v={i.result} className="whitespace-normal" /> : <Blank />}
                  </TableCell>
                  <TableCell onClick={e => e.stopPropagation()}>
                    {shot ? <StatusBadge status={i.status} /> : (
                      <StatusSelect<IssueStatus> value={i.status} options={ISSUE_STATUSES} onChange={s => updateIssue(i.id, { status: s })} label={`Status for ${i.id}`} />
                    )}
                  </TableCell>
                </TableRow>
                {isOpen && (
                  <TableRow className="bg-secondary/40 hover:bg-secondary/40">
                    <TableCell colSpan={8} className="py-3 pl-10 text-sm">
                      <p>{i.description || <Blank text="No description" />}</p>
                      <p className="mt-1.5 text-xs text-muted-foreground">
                        Identified: {fmtDate(i.dateIdentified)} · Anticipated in Risk Plan:{" "}
                        <span className="font-medium text-foreground">{i.inRiskPlan === null ? "—" : i.inRiskPlan ? "Yes" : "No"}</span>
                      </p>
                    </TableCell>
                  </TableRow>
                )}
              </Fragment>
            );
          })}
        </TableBody>
      </Table>
    </SectionCard>
  );
}
