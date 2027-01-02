import React, { useState } from 'react';
import RbGlitchText from './RbGlitchText';

export default function RbGlitchTextShowcase() {
  const [mode, setMode] = useState('slices');

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="flex w-full max-w-[520px] flex-col items-center gap-6">
        <div className="flex min-h-[160px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
          <RbGlitchText mode={mode} fontSize={44}>
            Midnight Cat
          </RbGlitchText>
        </div>

        <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {['slices', 'rgb', 'scan', 'noise'].map((m) => (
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
      </div>
    </div>
  );
}
