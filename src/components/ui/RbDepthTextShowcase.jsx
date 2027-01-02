import React, { useState } from 'react';
import RbDepthText from './RbDepthText';

export default function RbDepthTextShowcase() {
  const [useAccent, setUseAccent] = useState(true);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="flex w-full max-w-[520px] flex-col items-center gap-6">
        <div className="flex min-h-[180px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-10">
          <RbDepthText
            text="Whiskers"
            depthColor={useAccent ? 'var(--component-accent, #007AFF)' : 'var(--text-secondary)'}
            layers={26}
            depth={2}
            hoverPush={0.35}
          />
        </div>

        <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {[
            { label: 'Accent depth', value: true },
            { label: 'Grey depth', value: false },
          ].map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => setUseAccent(opt.value)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                useAccent === opt.value
                  ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
