import type { Val as V } from "@/lib/placeholder";
import { formatValue, type Fmt } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { SampleTag } from "./SampleTag";

interface Props {
  v: V<unknown>;
  format?: Fmt;
  className?: string;
  /** Custom formatter; overrides `format`. */
  render?: (value: unknown) => string;
}

/** Renders a value; placeholders get a dashed amber underline, a SAMPLE pill and a tooltip. */
export function Val({ v, format = "text", className, render }: Props) {
  const text = render ? render(v.value) : formatValue(v.value, format);
  if (!v.placeholder) {
    if (!v.note) return <span className={className}>{text}</span>;
    return (
      <Tooltip>
        <TooltipTrigger asChild><span className={cn("cursor-help", className)}>{text}</span></TooltipTrigger>
        <TooltipContent>{v.note}</TooltipContent>
      </Tooltip>
    );
  }
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className={cn("inline-flex items-baseline cursor-help whitespace-nowrap", className)}>
          <span className="border-b border-dashed border-placeholder">{text}</span>
          <SampleTag />
        </span>
      </TooltipTrigger>
      <TooltipContent className="max-w-xs">
        <p className="font-semibold">Sample value</p>
        <p className="text-muted-foreground">{v.note ?? "Replace in src/data/project.ts"}</p>
      </TooltipContent>
    </Tooltip>
  );
}
