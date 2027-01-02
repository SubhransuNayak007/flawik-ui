import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import * as Mod from './LwAuroraBackground';

export default function LwAuroraBackgroundShowcase() {
  const Comp = Object.values(Mod).find((v) => typeof v === 'function');
  const demoContent = (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[13px] font-medium text-[var(--text-primary)]">
      Aurora Background
    </div>
  );
  return (
    <ErrorBoundary>
      <div className="relative h-full min-h-[220px] w-full overflow-hidden rounded-2xl">
        {Comp ? (
          <Comp className="h-full w-full">
            {demoContent}
          </Comp>
        ) : demoContent}
      </div>
    </ErrorBoundary>
  );
}
