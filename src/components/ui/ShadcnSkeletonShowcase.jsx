import * as React from "react";
import { Skeleton } from "./ShadcnSkeleton";

export default function ShadcnSkeletonShowcase() {
  const [loaded, setLoaded] = React.useState(false);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex w-full max-w-xs flex-col items-center gap-4">
        <div className="flex w-full items-center gap-3 rounded-xl border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-4">
          {loaded ? (
            <>
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[var(--sunken,#F5F5F5)] text-sm font-semibold text-[var(--text-primary,#0A0A0A)]">
                M
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[var(--text-primary,#0A0A0A)]">Miso</p>
                <p className="text-xs text-[var(--text-secondary,#525252)]">
                  Tabby on the sunny shelf
                </p>
              </div>
            </>
          ) : (
            <>
              <Skeleton className="size-11 shrink-0 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3.5 w-2/3" />
                <Skeleton className="h-3 w-full" />
              </div>
            </>
          )}
        </div>
        <button
          type="button"
          onClick={() => setLoaded((v) => !v)}
          className="inline-flex h-8 items-center rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] px-3 text-xs font-semibold text-[var(--text-primary,#0A0A0A)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          {loaded ? "Show skeleton" : "Load cat card"}
        </button>
      </div>
    </div>
  );
}
