import React, { useState } from 'react';
import RbStrokeText from './RbStrokeText';

const FILL_MODES = ['wipe', 'fade', 'none'];

export default function RbStrokeTextShowcase() {
  const [fillMode, setFillMode] = useState('wipe');
  const [runKey, setRunKey] = useState(0);

  const handleSelect = (mode) => {
    setFillMode(mode);
    setRunKey((k) => k + 1);
  };

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="flex w-full max-w-[560px] flex-col items-center gap-4">
        <div className="flex h-[200px] w-full items-center justify-center overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 text-[var(--text-primary)]">
          <RbStrokeText
            key={`${fillMode}-${runKey}`}
            text="Purr & Page"
            strokeColor="var(--component-accent, #007AFF)"
            fillColor="currentColor"
            fillMode={fillMode}
            strokeWidth={2}
            fontSize={86}
            drawDuration={1.4}
            trigger="mount"
            hoverRedraw
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
            {FILL_MODES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleSelect(item)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                  fillMode === item
                    ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setRunKey((k) => k + 1)}
            className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[12px] text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            Replay
          </button>
        </div>
      </div>
    </div>
  );
}
