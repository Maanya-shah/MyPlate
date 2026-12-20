import { AlertTriangle } from "lucide-react";
import * as data from "@/data/project";
import { countPlaceholders } from "@/lib/placeholder";

const count = countPlaceholders(data);

export function PlaceholderBanner() {
  if (count === 0 && !data.tasksAreSample) return null;
  return (
    <div className="border-b border-placeholder/40 bg-placeholder/10">
      <div className="mx-auto flex max-w-7xl items-start gap-2 px-4 py-2.5 text-sm text-amber-900 lg:px-6">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-placeholder" aria-hidden />
        <p>
          <strong>{count} sample values on this dashboard.</strong>{" "}
          {data.tasksAreSample && <>The October task list is also sample data. </>}
          Replace them in <code className="rounded bg-white/70 px-1 font-mono text-xs">src/data/project.ts</code> before taking report screenshots.
        </p>
      </div>
    </div>
  );
}
