import React, { useRef, useState } from 'react';
import FancyVerticalCutReveal from './FancyVerticalCutReveal';

export default function FancyVerticalCutRevealShowcase() {
  const revealRef = useRef(null);
  const [splitBy, setSplitBy] = useState('words');

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-4 px-4">
      <div className="flex min-h-[160px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
        <FancyVerticalCutReveal
          key={splitBy}
          ref={revealRef}
          splitBy={splitBy}
          staggerDuration={splitBy === 'characters' ? 0.03 : 0.14}
          staggerFrom="first"
          containerClassName="justify-center text-[26px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]"
        >
          Quiet cats, crisp components.
        </FancyVerticalCutReveal>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {['words', 'characters'].map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setSplitBy(mode)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                splitBy === mode
                  ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => revealRef.current?.startAnimation()}
          className="cursor-pointer rounded-xl bg-[var(--component-accent-fill,#0071eb)] px-3.5 py-1.5 text-[12px] font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          Replay
        </button>
      </div>
    </div>
  );
}
