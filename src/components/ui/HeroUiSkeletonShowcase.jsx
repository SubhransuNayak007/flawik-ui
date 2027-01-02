import React, { useState } from "react";
import HeroUiSkeleton from "./HeroUiSkeleton";

export default function HeroUiSkeletonShowcase() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-xs space-y-4">
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setLoaded((v) => !v)}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            {loaded ? "Show skeleton" : "Show content"}
          </button>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
          {loaded ? (
            <>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--sunken)] text-xs font-semibold text-[var(--text-primary)]">
                MK
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                  Mittens the librarian
                </p>
                <p className="truncate text-xs text-[var(--text-secondary)]">
                  Guarding the west bookshelf
                </p>
              </div>
            </>
          ) : (
            <>
              <HeroUiSkeleton className="h-10 w-10 shrink-0 rounded-full" />
              <div className="flex-1 space-y-2">
                <HeroUiSkeleton className="h-3.5 w-3/5" />
                <HeroUiSkeleton className="h-3 w-4/5" />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
