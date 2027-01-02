import React, { useRef } from 'react';
import FancyTextRotate from './FancyTextRotate';

const WORDS = ['Monochrome', 'Tactile', 'Lightweight', 'Purr-fect'];

export default function FancyTextRotateShowcase() {
  const rotateRef = useRef(null);

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-4 px-4">
      <div className="flex min-h-[160px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
        <div className="flex items-center gap-2 text-[28px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
          <span>Flawik is</span>
          <FancyTextRotate
            ref={rotateRef}
            texts={WORDS}
            mainClassName="rounded-xl bg-[var(--component-accent-fill,#0071eb)] px-3 py-1 text-white overflow-hidden"
            staggerFrom="last"
            staggerDuration={0.025}
            rotationInterval={2200}
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => rotateRef.current?.previous()}
          className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          Prev
        </button>
        <button
          type="button"
          onClick={() => rotateRef.current?.next()}
          className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          Next
        </button>
      </div>
    </div>
  );
}
