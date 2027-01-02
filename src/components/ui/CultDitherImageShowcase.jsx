import React, { useState } from 'react';
import CultDitherImage from './CultDitherImage';

export default function CultDitherImageShowcase() {
  const [reveal, setReveal] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center gap-3 p-4">
      <CultDitherImage
        src="/images/cats/moon-cat.jpg"
        reveal={reveal}
        caption={reveal ? 'Partial dither reveal' : 'Full monochrome dither'}
      />
      <button
        type="button"
        aria-pressed={reveal}
        onClick={() => setReveal((v) => !v)}
        className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[11.5px] font-semibold text-[var(--text-primary)] hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
      >
        {reveal ? 'Show full dither' : 'Split reveal'}
      </button>
    </div>
  );
}
