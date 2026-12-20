import { goals, type GoalId } from "@/data/project";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function GoalTag({ goal }: { goal: GoalId }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="inline-flex cursor-help items-center rounded border border-primary/25 bg-secondary px-1.5 py-0.5 text-[11px] font-semibold text-primary">
          G{goal}
        </span>
      </TooltipTrigger>
      <TooltipContent>Goal {goal}: {goals[goal].name}</TooltipContent>
    </Tooltip>
  );
}

export function GoalTags({ goals: gs }: { goals: GoalId[] }) {
  return <span className="inline-flex flex-nowrap gap-1">{gs.map(g => <GoalTag key={g} goal={g} />)}</span>;
}
