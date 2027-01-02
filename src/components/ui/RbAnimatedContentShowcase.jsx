import React, { useState } from 'react';
import RbAnimatedContent from './RbAnimatedContent';

export default function RbAnimatedContentShowcase() {
  const [runKey, setRunKey] = useState(0);
  const [direction, setDirection] = useState('vertical');

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-5 px-4">
      <RbAnimatedContent key={`${runKey}-${direction}`} direction={direction} className="w-full">
        <div className="rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6">
          <p className="text-[16px] font-semibold text-[var(--text-primary)]">Miso&apos;s Reading List</p>
          <p className="mt-1.5 text-[13px] text-[var(--text-secondary)]">
            Three quiet chapters on sunbeams, cardboard boxes, and spring physics.
          </p>
        </div>
      </RbAnimatedContent>

      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {['vertical', 'horizontal'].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDirection(d)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                direction === d
                  ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setRunKey((k) => k + 1)}
          className="cursor-pointer rounded-xl bg-[var(--component-accent-fill,#0071eb)] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          Replay
        </button>
      </div>
    </div>
  );
}
