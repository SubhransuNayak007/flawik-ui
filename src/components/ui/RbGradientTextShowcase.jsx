import React, { useState } from 'react';
import RbGradientText from './RbGradientText';

export default function RbGradientTextShowcase() {
  const [variant, setVariant] = useState('linear');

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="flex w-full max-w-[520px] flex-col items-center gap-6">
        <div className="flex min-h-[160px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8 text-center">
          <RbGradientText
            variant={variant}
            animationSpeed={5}
            showBorder
            className="text-[28px] font-semibold tracking-tight"
          >
            Library in motion
          </RbGradientText>
        </div>

        <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {['linear', 'flow', 'conic'].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setVariant(v)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                variant === v
                  ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
