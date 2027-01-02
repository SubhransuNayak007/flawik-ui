import React, { useState } from 'react';
import RbSplitText from './RbSplitText';

export default function RbSplitTextShowcase() {
  const [runKey, setRunKey] = useState(0);
  const [by, setBy] = useState('chars');

  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-6 px-4">
      <div className="flex min-h-[148px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8 text-center">
        <RbSplitText
          key={`${runKey}-${by}`}
          text="Miso naps on the sunny library shelf"
          by={by}
          className="justify-center text-[24px] leading-snug"
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {['chars', 'words'].map((mode) => {
            const active = by === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setBy(mode)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                  active
                    ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                By {mode}
              </button>
            );
          })}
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
