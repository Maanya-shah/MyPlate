import { cn } from "@/lib/utils";

/** Tiny amber "SAMPLE" pill. Never hidden, including screenshot mode. */
export function SampleTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "ml-1 inline-flex items-center rounded-full border border-placeholder/50 bg-placeholder/15 px-1.5 py-px align-middle text-[9px] font-bold uppercase leading-none tracking-wider text-amber-800",
        className,
      )}
    >
      Sample
    </span>
  );
}

/** Muted "To be added" for LEAVE BLANK fields. */
export function Blank({ text = "To be added", className }: { text?: string; className?: string }) {
  return <span className={cn("italic text-muted-foreground/80", className)}>{text}</span>;
}
