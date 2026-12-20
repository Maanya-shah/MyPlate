import { cn } from "@/lib/utils";
import { statusTone, toneClasses, toneDot, type Tone } from "@/lib/tone";

interface Props { status: string; priority?: string; tone?: Tone; className?: string }

/** Always text + colour, never colour alone. */
export function StatusBadge({ status, priority, tone, className }: Props) {
  const t = tone ?? statusTone(status, priority);
  return (
    <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-medium", toneClasses[t], className)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", toneDot[t])} aria-hidden />
      {status}
    </span>
  );
}
