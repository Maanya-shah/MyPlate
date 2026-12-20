import { MealCardChecklist } from "@/components/quality/MealCardChecklist";
import { FeedbackTable } from "@/components/quality/FeedbackTable";
import { ReachRunChart } from "@/components/quality/ReachRunChart";

export function QualityTab() {
  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">
        <strong className="text-foreground">Quality Control</strong> checks deliverables before they reach students.{" "}
        <strong className="text-foreground">Quality Assurance</strong> checks whether our process is working.
      </p>
      <MealCardChecklist />
      <FeedbackTable />
      <ReachRunChart />
    </div>
  );
}
