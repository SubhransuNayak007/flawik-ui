import React, { useState } from 'react';
import FancyLetterSwapForwardAnim from './FancyLetterSwapForwardAnim';

export default function FancyLetterSwapForwardAnimShowcase() {
  const [reverse, setReverse] = useState(true);

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-4 px-4">
      <div className="flex min-h-[150px] w-full flex-col items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
        <FancyLetterSwapForwardAnim
          label="Moon Cat Archive"
          reverse={reverse}
          className="cursor-pointer text-[28px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]"
        />
        <p className="mt-2 text-[12px] text-[var(--text-secondary)]">
          Hover to cycle letters forward
        </p>
      </div>

      <button
        type="button"
        onClick={() => setReverse((r) => !r)}
        className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        Direction: {reverse ? 'Down' : 'Up'}
      </button>
    </div>
  );
}
