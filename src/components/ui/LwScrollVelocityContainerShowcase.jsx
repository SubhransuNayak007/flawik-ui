import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import * as Mod from './LwScrollVelocityContainer';

export default function LwScrollVelocityContainerShowcase() {
  const Comp = Object.values(Mod).find((v) => typeof v === 'function');
  const demoContent = (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[13px] font-medium text-[var(--text-primary)]">
      Scroll Velocity Container
    </div>
  );
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        {Comp ? (
          <Comp className="">
            {demoContent}
          </Comp>
        ) : demoContent}
      </div>
    </ErrorBoundary>
  );
}
