import { GanttChart } from "@/components/schedule/GanttChart";
import { MilestoneReviewTable } from "@/components/schedule/MilestoneReviewTable";

export function ScheduleTab() {
  return (
    <div className="space-y-6">
      <GanttChart />
      <MilestoneReviewTable />
    </div>
  );
}
