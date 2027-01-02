import React, { useState } from 'react';
import RbFoldText from './RbFoldText';

export default function RbFoldTextShowcase() {
  const [foldStyle, setFoldStyle] = useState('paper');
  const [runKey, setRunKey] = useState(0);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="flex w-full max-w-[520px] flex-col items-center gap-6">
        <div className="flex min-h-[160px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8 text-center">
          <RbFoldText
            key={`${foldStyle}-${runKey}`}
            text="Pages unfold"
            foldStyle={foldStyle}
            fontSize={44}
            hoverRefold
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
            {['paper', 'blinds', 'flip'].map((styleName) => (
              <button
                key={styleName}
                type="button"
                onClick={() => setFoldStyle(styleName)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                  foldStyle === styleName
                    ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {styleName}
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
