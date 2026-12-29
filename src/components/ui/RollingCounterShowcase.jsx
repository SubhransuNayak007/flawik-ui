import React, { useState } from 'react';
import { Minus, Plus, Shuffle } from 'lucide-react';
import RollingCounter from './RollingCounter';

export default function RollingCounterShowcase() {
  const [count, setCount] = useState(142);

  return (
    <div className="flex w-full max-w-[420px] flex-col items-center gap-5 px-4">
      <div className="flex w-full flex-col items-center gap-2 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.2)]">
        <span className="text-[12.5px] font-medium text-[var(--text-subtle)]">Daily purr score</span>
        <RollingCounter value={count} className="text-[48px] leading-none" />
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Decrease"
          onClick={() => setCount((c) => Math.max(0, c - 7))}
          className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <Minus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setCount(Math.floor(100 + Math.random() * 899))}
          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-[12.5px] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Randomize</span>
        </button>
        <button
          type="button"
          aria-label="Increase"
          onClick={() => setCount((c) => c + 13)}
          className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
