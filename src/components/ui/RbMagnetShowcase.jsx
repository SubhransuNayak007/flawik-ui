import React from 'react';
import RbMagnet from './RbMagnet';

export default function RbMagnetShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center gap-6 overflow-hidden p-6">
      <RbMagnet padding={120} magnetStrength={2.4} tilt={10} scale={1.04}>
        <button
          type="button"
          className="rounded-xl border border-[var(--border)] bg-[var(--component-accent,#007AFF)] px-6 py-3 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          Adopt a cat
        </button>
      </RbMagnet>
      <RbMagnet padding={100} magnetStrength={3} scale={1.03}>
        <button
          type="button"
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          Browse library
        </button>
      </RbMagnet>
    </div>
  );
}
