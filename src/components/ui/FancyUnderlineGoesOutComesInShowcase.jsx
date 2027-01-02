import React, { useState } from 'react';
import FancyUnderlineGoesOutComesIn from './FancyUnderlineGoesOutComesIn';

export default function FancyUnderlineGoesOutComesInShowcase() {
  const [direction, setDirection] = useState('left');

  return (
    <div className="flex w-full max-w-[460px] flex-col items-center gap-4 px-4">
      <div className="flex min-h-[150px] w-full flex-col items-center justify-center gap-3 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
        <FancyUnderlineGoesOutComesIn
          direction={direction}
          className="text-[26px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]"
        >
          Shelf Inventory
        </FancyUnderlineGoesOutComesIn>
        <p className="text-[12px] text-[var(--text-secondary)]">
          Hover to wipe underline out and back in
        </p>
      </div>

      <button
        type="button"
        onClick={() => setDirection((d) => (d === 'left' ? 'right' : 'left'))}
        className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        Direction: {direction === 'left' ? 'Left' : 'Right'}
      </button>
    </div>
  );
}
