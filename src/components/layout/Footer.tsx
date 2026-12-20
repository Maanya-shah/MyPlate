import { useStore } from "@/lib/store";

export function Footer({ showReset = true }: { showReset?: boolean }) {
  const { reset, hasEdits } = useStore();
  return (
    <footer className="mt-10 border-t bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-6">
        <p>© 2026 MyPlate · Fueling the future, one meal at a time.</p>
        {showReset && (
          <button
            onClick={() => {
              if (window.confirm("Clear all edits saved in this browser? The data file is not affected.")) reset();
            }}
            className="self-start text-xs text-muted-foreground/80 underline-offset-2 hover:text-foreground hover:underline sm:self-auto"
          >
            Reset local edits{hasEdits ? " •" : ""}
          </button>
        )}
      </div>
    </footer>
  );
}
