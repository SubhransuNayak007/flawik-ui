import React, { useState } from 'react';
import FancyLetter3dSwap from './FancyLetter3dSwap';

export default function FancyLetter3dSwapShowcase() {
  const [direction, setDirection] = useState('top');

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-4 px-4">
      <div className="flex min-h-[160px] w-full flex-col items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
        <FancyLetter3dSwap
          rotateDirection={direction}
          mainClassName="cursor-pointer text-[32px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]"
          secondFaceClassName="text-[var(--component-accent,#007aff)]"
        >
          Hover to flip
        </FancyLetter3dSwap>
        <p className="mt-2 text-[12px] text-[var(--text-secondary)]">
          Move pointer over the headline
        </p>
      </div>

      <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
        {['top', 'bottom', 'left', 'right'].map((dir) => (
          <button
            key={dir}
            type="button"
            onClick={() => setDirection(dir)}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
              direction === dir
                ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {dir}
          </button>
        ))}
      </div>
    </div>
  );
}
