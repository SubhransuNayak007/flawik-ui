import React, { useState } from 'react';

const SUGGEST = 'beside the sunny east window shelf';

/**
 * KokonutAiAutocomplete — inline ghost-text prompt input letting
 * users accept AI completion with Tab or the Accept pill.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiAutocomplete({ className = '' }) {
  const [val, setVal] = useState('Reserve a quiet bench ');
  const showGhost = val.length > 0 && !val.includes('east window');

  const accept = () => {
    if (showGhost) setVal((v) => `${v.trimEnd()} ${SUGGEST}`);
  };

  return (
    <div className={`w-full max-w-[360px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-3 text-[13px] leading-relaxed">
        <span className="font-semibold text-[var(--text-primary)]">{val}</span>
        {showGhost && (
          <span className="text-[var(--text-subtle)]">{SUGGEST}</span>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="text-[11px] text-[var(--text-secondary)]">
          {showGhost ? 'Suggestion ready' : 'Completion accepted'}
        </span>
        <div className="flex gap-1.5">
          {showGhost ? (
            <button
              type="button"
              onClick={accept}
              className="cursor-pointer rounded-full bg-[var(--component-accent-fill,#0071eb)] px-3 py-1 text-[11px] font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              Accept (Tab)
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setVal('Reserve a quiet bench ')}
              className="cursor-pointer rounded-full bg-[var(--sunken)] px-3 py-1 text-[11px] font-semibold text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
