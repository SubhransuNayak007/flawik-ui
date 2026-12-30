import React, { useState } from 'react';

/**
 * CossSeparator — hairline horizontal and vertical separator primitive
 * with optional centered label and interactive layout toggle.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossSeparator({ className = '' }) {
  const [orientation, setOrientation] = useState('horizontal');

  return (
    <div className={`w-full max-w-[320px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 ${className}`}>
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[12px] font-semibold text-[var(--text-primary)]">Separator</span>
        <div className="flex rounded-full border border-[var(--border)] bg-[var(--sunken)] p-0.5">
          {['horizontal', 'vertical'].map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={orientation === mode}
              onClick={() => setOrientation(mode)}
              className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                orientation === mode ? 'bg-[var(--surface)] text-[var(--component-accent,#007aff)] shadow-xs' : 'text-[var(--text-secondary)]'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {orientation === 'horizontal' ? (
        <div className="space-y-3">
          <div className="text-[13px] font-semibold text-[var(--text-primary)]">Morning naps</div>
          <div role="separator" aria-orientation="horizontal" className="h-px w-full bg-[var(--border)]" />
          <div className="flex items-center gap-3">
            <div role="separator" aria-orientation="horizontal" className="h-px flex-1 bg-[var(--border)]" />
            <span className="text-[11px] font-semibold text-[var(--text-secondary)]">Reading break</span>
            <div role="separator" aria-orientation="horizontal" className="h-px flex-1 bg-[var(--border)]" />
          </div>
          <div className="text-[12px] text-[var(--text-secondary)]">Sunny window bench reserved until noon.</div>
        </div>
      ) : (
        <div className="flex h-10 items-center justify-center gap-4 text-[13px] font-semibold text-[var(--text-primary)]">
          <span>Elements</span>
          <div role="separator" aria-orientation="vertical" className="h-5 w-px bg-[var(--border-strong)]" />
          <span>Icons</span>
          <div role="separator" aria-orientation="vertical" className="h-5 w-px bg-[var(--border-strong)]" />
          <span>Styles</span>
        </div>
      )}
    </div>
  );
}
