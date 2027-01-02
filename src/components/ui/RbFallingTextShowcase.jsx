import React, { useState } from 'react';
import RbFallingText from './RbFallingText';

export default function RbFallingTextShowcase() {
  const [resetKey, setResetKey] = useState(0);

  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-4 px-4">
      <RbFallingText key={resetKey} />
      <button
        type="button"
        onClick={() => setResetKey((k) => k + 1)}
        className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        Reset shelf
      </button>
    </div>
  );
}
