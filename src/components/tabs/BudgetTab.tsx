import { BudgetTable } from "@/components/budget/BudgetTable";
import { BudgetSummary } from "@/components/budget/BudgetSummary";
import { SponsorTable } from "@/components/budget/SponsorTable";
import { SurplusLedger } from "@/components/budget/SurplusLedger";
import { CostPerStudentChart } from "@/components/budget/CostPerStudentChart";

export function BudgetTab() {
  return (
    <div className="space-y-6">
      <BudgetTable />
      <BudgetSummary />
      <SponsorTable />
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3"><SurplusLedger /></div>
        <div className="lg:col-span-2"><CostPerStudentChart /></div>
      </div>
    </div>
  );
}
