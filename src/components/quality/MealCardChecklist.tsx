import { Check, X } from "lucide-react";
import type { MealCardChecklist as CL } from "@/data/project";
import { useStore } from "@/lib/store";
import { useShot } from "@/lib/shot";
import { firstPassYield } from "@/lib/calc";
import { fmtPercent } from "@/lib/format";
import { cn } from "@/lib/utils";
import { SectionCard } from "@/components/shared/SectionCard";
import { Blank } from "@/components/shared/SampleTag";
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const CRITERIA: { key: keyof CL; label: string }[] = [
  { key: "ingredients", label: "Ingredients" },
  { key: "instructions", label: "Instructions" },
  { key: "prepTime", label: "Prep Time" },
  { key: "costPerServing", label: "Cost/Serving" },
  { key: "nutrition", label: "Nutrition" },
  { key: "budgetTips", label: "Budget Tips" },
];

/** null → pass → fail → null */
const cycle = (v: boolean | null) => (v === null ? true : v ? false : null);

function TriState({ value, onChange, label, readOnly }: { value: boolean | null; onChange: (v: boolean | null) => void; label: string; readOnly: boolean }) {
  const state = value === null ? "Not checked" : value ? "Pass" : "Fail";
  const body = value === null
    ? <span className="block h-5 w-5 rounded border border-dashed border-muted-foreground/40" />
    : value
      ? <span className="flex h-5 w-5 items-center justify-center rounded bg-success text-white"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>
      : <span className="flex h-5 w-5 items-center justify-center rounded bg-danger text-white"><X className="h-3.5 w-3.5" strokeWidth={3} /></span>;
  if (readOnly) return <span className="inline-flex" title={`${label}: ${state}`}>{body}<span className="sr-only">{state}</span></span>;
  return (
    <button type="button" onClick={() => onChange(cycle(value))} className="inline-flex rounded p-0.5 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={`${label}: ${state}. Click to change.`} title={`${label}: ${state} (click to change)`}>
      {body}
    </button>
  );
}

export function MealCardChecklist() {
  const { mealCards, updateMealCard } = useStore();
  const shot = useShot();
  const fpy = firstPassYield(mealCards);

  return (
    <SectionCard
      title="Meal Card Quality Checklist (QC)"
      description="Every weekly meal card is checked against six criteria before it is posted. Click a box to cycle: not checked → pass → fail."
      figureTitle="Meal card quality control checklist"
      bodyClassName="p-0"
    >
      <Table>
        <TableHeader className="sticky top-0 z-10 bg-card">
          <TableRow>
            <TableHead>Week</TableHead>
            <TableHead className="min-w-[160px]">Recipe</TableHead>
            {CRITERIA.map(c => <TableHead key={c.key} className="text-center">{c.label}</TableHead>)}
            <TableHead className="text-center">Passed 1st Review</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mealCards.map(m => (
            <TableRow key={m.week} className="even:bg-muted/40">
              <TableCell className="tabular-nums">{m.week}</TableCell>
              <TableCell>{m.name || <Blank />}</TableCell>
              {CRITERIA.map(c => (
                <TableCell key={c.key} className="py-1.5 text-center">
                  <TriState readOnly={shot} value={m.checklist[c.key]} label={`Week ${m.week} ${c.label}`}
                    onChange={v => updateMealCard(m.week, { checklist: { [c.key]: v } })} />
                </TableCell>
              ))}
              <TableCell className="py-1.5 text-center">
                <span className="inline-flex items-center gap-1.5">
                  <TriState readOnly={shot} value={m.passedFirstReview} label={`Week ${m.week} passed first review`}
                    onChange={v => updateMealCard(m.week, { passedFirstReview: v })} />
                  <span className={cn("w-6 text-left text-xs", m.passedFirstReview === null && "text-muted-foreground")}>
                    {m.passedFirstReview === null ? "—" : m.passedFirstReview ? "Yes" : "No"}
                  </span>
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow className="bg-secondary hover:bg-secondary">
            <TableCell colSpan={9} className="font-semibold">
              First-pass yield:{" "}
              {fpy ? <span className="tabular-nums">{fpy.passed} of {fpy.total} ({fmtPercent(fpy.pct, 0)})</span> : <Blank text="Not yet recorded" className="font-normal" />}
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </SectionCard>
  );
}
