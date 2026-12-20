import type { ReactNode } from "react";

export function PageTitle({ title, crumb, right }: { title: string; crumb: string; right?: ReactNode }) {
  return (
    <div className="border-b bg-card">
      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              <span className="font-medium text-accent">MyPlate</span> / {crumb}
            </p>
          </div>
          {/* Do NOT change to "Powered by Workday" until the integration is live. */}
          {right ?? <p className="text-sm text-muted-foreground">Workday integration: planned</p>}
        </div>
      </div>
    </div>
  );
}
