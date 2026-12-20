import { GoalVarianceTable } from "@/components/results/GoalVarianceTable";
import { HeadlineResults } from "@/components/results/HeadlineResults";

export function ResultsTab() {
  return (
    <div className="space-y-6">
      <GoalVarianceTable />
      <HeadlineResults />
    </div>
  );
}
