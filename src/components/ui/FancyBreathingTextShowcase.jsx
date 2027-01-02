import React, { useState } from 'react';
import FancyBreathingText from './FancyBreathingText';

export default function FancyBreathingTextShowcase() {
  const [staggerFrom, setStaggerFrom] = useState('center');

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-4 px-4">
      <div className="flex min-h-[160px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
        <FancyBreathingText
          key={staggerFrom}
          staggerFrom={staggerFrom}
          fromFontVariationSettings="'wght' 300"
          toFontVariationSettings="'wght' 700"
          className="text-[36px] tracking-[-0.03em] text-[var(--text-primary)]"
        >
          Purring quietly
        </FancyBreathingText>
      </div>

      <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
        {['first', 'center', 'last'].map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setStaggerFrom(mode)}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
              staggerFrom === mode
                ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {mode}
          </button>
        ))}
      </div>
    </div>
  );
}
