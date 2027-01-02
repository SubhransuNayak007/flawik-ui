import React, { useState } from 'react';
import FancyScrambleHover from './FancyScrambleHover';

export default function FancyScrambleHoverShowcase() {
  const [sequential, setSequential] = useState(true);

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-4 px-4">
      <div className="flex min-h-[150px] w-full flex-col items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
        <FancyScrambleHover
          text="Flawik Cat Index"
          sequential={sequential}
          revealDirection="start"
          className="cursor-pointer font-mono text-[24px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]"
          scrambledClassName="text-[var(--component-accent,#007aff)]"
        />
        <p className="mt-2 text-[12px] text-[var(--text-secondary)]">
          Hover to scramble and decode characters
        </p>
      </div>

      <button
        type="button"
        onClick={() => setSequential((s) => !s)}
        className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        Mode: {sequential ? 'Sequential' : 'Burst'}
      </button>
    </div>
  );
}
