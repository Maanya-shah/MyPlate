import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { StatusBadge } from "./StatusBadge";
import { PriorityChip } from "./PriorityChip";
import type { Priority } from "@/data/project";

interface Props<T extends string> {
  value: T;
  options: readonly T[];
  onChange: (v: T) => void;
  label: string;
  /** Used for "Not Started" colour rule. */
  priority?: string;
  kind?: "status" | "priority";
}

/** A Select whose trigger looks like the coloured badge (text + colour). */
export function StatusSelect<T extends string>({ value, options, onChange, label, priority, kind = "status" }: Props<T>) {
  const render = (v: T) => (kind === "priority" ? <PriorityChip priority={v as Priority} /> : <StatusBadge status={v} priority={priority} />);
  return (
    <Select value={value} onValueChange={v => onChange(v as T)}>
      <SelectTrigger aria-label={label} className="h-auto w-auto gap-1 border-transparent bg-transparent p-0.5 shadow-none hover:border-border focus:ring-1 [&>svg]:h-3.5 [&>svg]:w-3.5">
        {render(value)}
      </SelectTrigger>
      <SelectContent>
        {options.map(o => (
          <SelectItem key={o} value={o}>{render(o)}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
