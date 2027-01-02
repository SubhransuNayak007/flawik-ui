import React, { useState } from 'react';
import RbFadeContent from './RbFadeContent';

export default function RbFadeContentShowcase() {
  const [runKey, setRunKey] = useState(0);
  const [blur, setBlur] = useState(true);

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-5 px-4">
      <RbFadeContent key={`${runKey}-${blur}`} blur={blur} className="w-full">
        <div className="rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6">
          <p className="text-[16px] font-semibold text-[var(--text-primary)]">Library Index Card</p>
          <p className="mt-1.5 text-[13px] text-[var(--text-secondary)]">
            Gentle opacity and focus reveal for calm documentation surfaces.
          </p>
        </div>
      </RbFadeContent>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setBlur((b) => !b)}
          aria-pressed={blur}
          className={`cursor-pointer rounded-xl border px-3 py-1.5 text-[12px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
            blur
              ? 'border-[var(--component-accent,#007aff)] bg-[var(--surface)] text-[var(--component-accent,#007aff)]'
              : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)]'
          }`}
        >
          Blur veil
        </button>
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
