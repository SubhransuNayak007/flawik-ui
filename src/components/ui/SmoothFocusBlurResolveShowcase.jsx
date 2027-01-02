import React, { useState } from 'react';
import SmoothFocusBlurResolve from './SmoothFocusBlurResolve';

export function SmoothFocusBlurResolveShowcase() {
  const [key, setKey] = useState(0);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-4 text-center">
      <h3 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
        <SmoothFocusBlurResolve key={key}>Quiet cat archive</SmoothFocusBlurResolve>
      </h3>
      <button
        type="button"
        onClick={() => setKey((k) => k + 1)}
        className="cursor-pointer rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        Replay
      </button>
    </div>
  );
}

export default SmoothFocusBlurResolveShowcase;
