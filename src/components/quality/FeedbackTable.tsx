import { feedback, initiatives } from "@/data/project";
import { SectionCard } from "@/components/shared/SectionCard";
import { Val } from "@/components/shared/Val";
import { Blank } from "@/components/shared/SampleTag";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function FeedbackTable() {
  return (
    <SectionCard
      title="Event Feedback Review (QA / PDCA)"
      description="Plan → Do → Check → Act: feedback from each event informed the next."
      figureTitle="Post-event feedback and actions taken"
      bodyClassName="p-0"
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="min-w-[200px]">Event</TableHead>
            <TableHead className="text-right">Responses</TableHead>
            <TableHead className="text-right">Satisfaction (/5)</TableHead>
            <TableHead className="text-right">% Improved Understanding</TableHead>
            <TableHead className="text-right">% More Confident</TableHead>
            <TableHead className="min-w-[160px]">Top Feedback</TableHead>
            <TableHead className="min-w-[160px]">Change Made</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {feedback.map(f => (
            <TableRow key={f.initiativeId} className="even:bg-muted/40">
              <TableCell className="font-medium">{initiatives.find(i => i.id === f.initiativeId)?.name ?? f.initiativeId}</TableCell>
              <TableCell className="text-right tabular-nums"><Val v={f.responses} format="number" /></TableCell>
              <TableCell className="text-right tabular-nums"><Val v={f.satisfaction} format="decimal" /></TableCell>
              <TableCell className="text-right tabular-nums"><Val v={f.awarenessPct} render={n => `${n}%`} /></TableCell>
              <TableCell className="text-right tabular-nums"><Val v={f.confidencePct} render={n => `${n}%`} /></TableCell>
              <TableCell className="text-sm">{f.topFeedback || <Blank />}</TableCell>
              <TableCell className="text-sm">{f.changeMade || <Blank />}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </SectionCard>
  );
}
