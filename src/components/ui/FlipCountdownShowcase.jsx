import React, { useState } from 'react';
import { Pause, Play, Plus, RotateCcw } from 'lucide-react';
import FlipCountdown from './FlipCountdown';

export default function FlipCountdownShowcase() {
  const [running, setRunning] = useState(true);
  const [initial, setInitial] = useState(3725);
  const [resetKey, setResetKey] = useState(0);

  return (
    <div className="flex w-full max-w-[460px] flex-col items-center gap-6 px-4">
      <div className="flex w-full flex-col items-center gap-4 rounded-[26px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.2)]">
        <span className="text-[12.5px] font-medium text-[var(--text-subtle)]">Next salmon treat drop</span>
        <FlipCountdown key={resetKey} initialSeconds={initial} running={running} />
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-[12.5px] font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          {running ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
          <span>{running ? 'Pause' : 'Resume'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setInitial((s) => s + 60);
            setResetKey((k) => k + 1);
          }}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12.5px] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>1m</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setInitial(3725);
            setRunning(true);
            setResetKey((k) => k + 1);
          }}
          aria-label="Reset countdown"
          className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
