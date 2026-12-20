import { DECISIONS, type MilestoneDecision } from "@/data/project";
import { useStore } from "@/lib/store";
import { useShot } from "@/lib/shot";
import { fmtDate } from "@/lib/format";
import { SectionCard } from "@/components/shared/SectionCard";
import { StatusSelect } from "@/components/shared/StatusSelect";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Blank } from "@/components/shared/SampleTag";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function MilestoneReviewTable() {
  const { milestones, setDecision } = useStore();
  const shot = useShot();
  return (
    <SectionCard
      title="Milestone Review Log"
      description="At each checkpoint we checked the criteria and made a Go / Adjust decision."
      figureTitle="Milestone checkpoint reviews"
      bodyClassName="p-0"
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="min-w-[180px]">Milestone</TableHead>
            <TableHead>Review Date</TableHead>
            <TableHead className="min-w-[220px]">Criteria Checked</TableHead>
            <TableHead>Decision</TableHead>
            <TableHead className="min-w-[220px]">Notes</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {milestones.map(m => (
            <TableRow key={m.id} className="even:bg-muted/40">
              <TableCell className="font-medium">M{m.number}: {m.name}</TableCell>
              <TableCell className="whitespace-nowrap tabular-nums">{fmtDate(m.review.date)}</TableCell>
              <TableCell className="text-sm">{m.review.criteria}</TableCell>
              <TableCell>
                {shot ? <StatusBadge status={m.review.decision} /> : (
                  <StatusSelect<MilestoneDecision> value={m.review.decision} options={DECISIONS} onChange={d => setDecision(m.id, d)} label={`Decision for milestone ${m.number}`} />
                )}
              </TableCell>
              <TableCell className="text-sm">{m.review.notes || <Blank />}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </SectionCard>
  );
}
