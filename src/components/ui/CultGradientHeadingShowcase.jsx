import React, { useState } from 'react';
import CultGradientHeading from './CultGradientHeading';

export default function CultGradientHeadingShowcase() {
  const [variant, setVariant] = useState('accent');

  return (
    <div className="flex w-full max-w-[460px] flex-col items-center justify-center gap-4 p-6 text-center">
      <CultGradientHeading variant={variant} size="xl">
        Quiet Library
      </CultGradientHeading>
      <div className="flex gap-1.5">
        {['default', 'accent', 'subtle'].map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={variant === v}
            onClick={() => setVariant(v)}
            className={`rounded-lg border px-3 py-1 text-[11px] font-semibold capitalize transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
              variant === v
                ? 'border-[var(--component-accent,#007AFF)] bg-[var(--component-accent-fill,#0071EB)] text-white'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
