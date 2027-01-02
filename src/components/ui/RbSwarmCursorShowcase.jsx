import React from 'react';
import RbSwarmCursor from './RbSwarmCursor';

export default function RbSwarmCursorShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="relative h-64 w-full max-w-[440px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0A0A0A]">
        <RbSwarmCursor count={480} spread={68} accentColor="#007AFF">
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-center">
            <button
              type="button"
              data-swarm-target=""
              className="rounded-xl border border-neutral-700 bg-neutral-900/90 px-4 py-2 text-xs font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
            >
              Hover target
            </button>
            <p className="pointer-events-none text-[11px] font-medium text-neutral-400">
              Swarm orbits buttons · click for a burst
            </p>
          </div>
        </RbSwarmCursor>
      </div>
    </div>
  );
}
