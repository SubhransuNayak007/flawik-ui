import React, { useState } from 'react';
import SmoothFilamentTimer from './SmoothFilamentTimer';

export function SmoothFilamentTimerShowcase() {
  const [running, setRunning] = useState(true);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-4">
      <SmoothFilamentTimer running={running} startAt={12} />
      <button
        type="button"
        onClick={() => setRunning((r) => !r)}
        className="cursor-pointer rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        {running ? 'Pause' : 'Resume'}
      </button>
    </div>
  );
}

export default SmoothFilamentTimerShowcase;
