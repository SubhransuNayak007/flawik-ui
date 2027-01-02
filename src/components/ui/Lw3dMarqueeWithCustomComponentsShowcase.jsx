import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import * as Mod from './Lw3dMarqueeWithCustomComponents';

export default function Lw3dMarqueeWithCustomComponentsShowcase() {
  const Comp = Object.values(Mod).find((v) => typeof v === 'function');
  const demoContent = (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[13px] font-medium text-[var(--text-primary)]">
      3D Marquee With Custom Components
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
