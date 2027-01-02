import React, { useState } from 'react';
import RbMaskedHeading from './RbMaskedHeading';

export default function RbMaskedHeadingShowcase() {
  const [reveal, setReveal] = useState('rise');
  const [runKey, setRunKey] = useState(0);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="flex w-full max-w-[540px] flex-col items-center gap-6">
        <div className="flex min-h-[168px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
          <RbMaskedHeading
            key={`${reveal}-${runKey}`}
            text="Curated for cats"
            reveal={reveal}
            textScale={0.115}
            outline
            outlineWidth={1}
            outlineColor="var(--border-strong)"
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
            {['rise', 'scale', 'blur', 'wipe'].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setReveal(r)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                  reveal === r
                    ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setRunKey((k) => k + 1)}
            className="cursor-pointer rounded-xl bg-[var(--component-accent-fill,#0071EB)] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            Replay
          </button>
        </div>
      </div>
    </div>
  );
}
