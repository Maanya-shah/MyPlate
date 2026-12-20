import { cn } from "@/lib/utils";

/** Neutral label chip (areas, departments). */
export function Chip({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center whitespace-nowrap rounded border bg-secondary px-1.5 py-0.5 text-[11px] font-medium text-secondary-foreground", className)}>
      {children}
    </span>
  );
}
