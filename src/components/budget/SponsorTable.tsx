import { initiatives, sponsors } from "@/data/project";
import { SectionCard } from "@/components/shared/SectionCard";
import { Val } from "@/components/shared/Val";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Chip } from "@/components/shared/Chip";
import { Blank } from "@/components/shared/SampleTag";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function SponsorTable() {
  return (
    <SectionCard
      title="Sponsor Register"
      description="Every community partner, what they contributed and where it was used."
      figureTitle="Community partner register"
      bodyClassName="p-0"
    >
      <Table>
        <TableHeader className="sticky top-0 z-10 bg-card">
          <TableRow>
            <TableHead>Partner</TableHead>
            <TableHead>Type</TableHead>
            <TableHead className="text-right">Value</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="min-w-[200px]">Initiative</TableHead>
            <TableHead className="min-w-[200px]">Contribution</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sponsors.map(s => (
            <TableRow key={s.id} className="even:bg-muted/40">
              <TableCell className="font-medium">{s.name || <Blank />}</TableCell>
              <TableCell><Chip>{s.type}</Chip></TableCell>
              <TableCell className="text-right tabular-nums"><Val v={s.value} format="currency" /></TableCell>
              <TableCell><StatusBadge status={s.status} /></TableCell>
              <TableCell className="text-sm">{initiatives.find(i => i.id === s.initiativeId)?.name ?? "—"}</TableCell>
              <TableCell className="text-sm text-muted-foreground">{s.description}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </SectionCard>
  );
}
