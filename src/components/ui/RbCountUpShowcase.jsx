import React, { useState } from 'react';
import RbCountUp from './RbCountUp';

export default function RbCountUpShowcase() {
  const [runKey, setRunKey] = useState(0);
  const [mode, setMode] = useState('roll');

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="flex w-full max-w-[460px] flex-col items-center gap-6">
        <div className="flex min-h-[150px] w-full flex-col items-center justify-center gap-1 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
          <RbCountUp
            key={`${runKey}-${mode}`}
            from={0}
            to={1248}
            duration={1.6}
            mode={mode}
            separator=","
            trigger="load"
            className="text-[48px] font-semibold leading-none tracking-tight text-[var(--text-primary)]"
          />
          <span className="text-[13px] text-[var(--text-secondary)]">naps taken by the library cat</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
            {['roll', 'count'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                  mode === m
                    ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setRunKey((k) => k + 1)}
            className="cursor-pointer rounded-xl bg-[var(--component-accent-fill,#0071EB)] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            Replay
          </button>
        </div>
      </div>
    </div>
  );
}
