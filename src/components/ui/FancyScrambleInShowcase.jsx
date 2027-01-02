import React, { useRef } from 'react';
import FancyScrambleIn from './FancyScrambleIn';

export default function FancyScrambleInShowcase() {
  const scrambleRef = useRef(null);

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-4 px-4">
      <div className="flex min-h-[150px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
        <FancyScrambleIn
          ref={scrambleRef}
          text="Cataloguing 14 sleeping cats"
          className="font-mono text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]"
          scrambledClassName="font-mono text-[20px] font-semibold text-[var(--component-accent,#007aff)]"
        />
      </div>

      <button
        type="button"
        onClick={() => scrambleRef.current?.start()}
        className="cursor-pointer rounded-xl bg-[var(--component-accent-fill,#0071eb)] px-3.5 py-1.5 text-[12px] font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        Replay scramble
      </button>
    </div>
  );
}
