'use client';
import { useState } from 'react';
import { Cat } from 'lucide-react';
import RbRefineFrame from './RbRefineFrame';

const STAGES = ['queued', 'generating', 'refining', 'complete', 'error'];

export default function RbRefineFrameShowcase() {
  const [idx, setIdx] = useState(1);
  const status = STAGES[idx];

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-4 overflow-hidden p-6">
      <RbRefineFrame
        status={status}
        width={290}
        onRetry={() => setIdx(1)}
        hideAfter={0}
      >
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[var(--elevated)] text-[var(--text-primary)]">
          <Cat size={42} strokeWidth={1.6} />
          <span className="text-[13px] font-semibold">Portrait of Mochi</span>
          <span className="text-[11px] font-normal text-[var(--text-secondary)]">Sunlit shelf, chapter 4</span>
        </div>
      </RbRefineFrame>
      <div className="flex flex-wrap justify-center gap-1.5">
        {STAGES.map((s, i) => (
          <button
            key={s}
            type="button"
            onClick={() => setIdx(i)}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
              i === idx
                ? 'border-[var(--component-accent,#007AFF)] bg-[var(--component-accent-fill,#0071EB)] text-[var(--accent-contrast,#FFFFFF)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
