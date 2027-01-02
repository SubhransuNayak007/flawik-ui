import React, { useState } from 'react';
import RbShuffle from './RbShuffle';

const LABELS = ['CATNIP ARCHIVE', 'SUNNY SHELF INDEX', 'FLAWIK COMPONENT'];

export default function RbShuffleShowcase() {
  const [idx, setIdx] = useState(0);
  const [triggerKey, setTriggerKey] = useState(0);

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-6 px-4">
      <div
        onMouseEnter={() => setTriggerKey((k) => k + 1)}
        className="flex min-h-[132px] w-full cursor-pointer items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8"
      >
        <RbShuffle text={LABELS[idx]} triggerKey={triggerKey} className="text-[22px]" />
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setIdx((i) => (i + 1) % LABELS.length);
            setTriggerKey((k) => k + 1);
          }}
          className="cursor-pointer rounded-xl bg-[var(--component-accent-fill,#0071eb)] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          Shuffle phrase
        </button>
      </div>
    </div>
  );
}
