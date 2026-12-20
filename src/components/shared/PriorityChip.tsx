import { cn } from "@/lib/utils";
import type { Priority } from "@/data/project";

const cls: Record<Priority, string> = {
  High: "border-danger text-red-700",
  Medium: "border-warning text-amber-800",
  Low: "border-success text-emerald-800",
};

export function PriorityChip({ priority, className }: { priority: Priority; className?: string }) {
  return (
    <span className={cn("inline-flex items-center whitespace-nowrap rounded-full border bg-card px-2 py-0.5 text-xs font-medium", cls[priority], className)}>
      {priority}
    </span>
  );
}
