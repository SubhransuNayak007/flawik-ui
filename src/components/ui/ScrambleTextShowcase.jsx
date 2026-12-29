import React, { useState } from 'react';
import ScrambleText from './ScrambleText';

const PHRASES = ['Flawik UI Library', 'Sixty-one elements', 'Crafted for motion'];

export default function ScrambleTextShowcase() {
  const [idx, setIdx] = useState(0);

  return (
    <div className="flex w-full max-w-[460px] flex-col items-center gap-5 px-4">
      <div className="flex min-h-[120px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.2)]">
        <ScrambleText
          text={PHRASES[idx]}
          className="text-center text-[24px] font-semibold text-[var(--text-primary)] sm:text-[28px]"
        />
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setIdx((i) => (i + 1) % PHRASES.length)}
          className="cursor-pointer rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 text-[12.5px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          Next phrase
        </button>
        <span className="text-[12px] text-[var(--text-subtle)]">or hover text</span>
      </div>
    </div>
  );
}
