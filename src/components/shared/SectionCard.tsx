import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useShot } from "@/lib/shot";
import { SampleTag } from "./SampleTag";

interface Props {
  title: string;
  description?: ReactNode;
  /** Report figure caption; shown as a label in screenshot mode. */
  figureTitle?: string;
  /** Buttons/filters: hidden in screenshot mode. */
  actions?: ReactNode;
  /** Mark the whole card as sample data. */
  sample?: boolean;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function SectionCard({ title, description, figureTitle, actions, sample, children, className, bodyClassName }: Props) {
  const shot = useShot();
  return (
    <section className={cn("rounded-lg border bg-card shadow-sm", className)}>
      <div className="flex flex-col gap-3 border-b px-5 py-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          {shot && figureTitle && (
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-accent">Figure: {figureTitle}</p>
          )}
          <h2 className="text-base font-semibold text-foreground">
            {title}
            {sample && <SampleTag className="ml-2" />}
          </h2>
          {description && <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>}
        </div>
        {actions && !shot && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
      <div className={cn("p-5", bodyClassName)}>{children}</div>
    </section>
  );
}
