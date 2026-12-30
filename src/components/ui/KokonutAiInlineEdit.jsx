import React, { useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';

const VERSIONS = {
  base: 'The cat sat on the east window bench beside the reference shelves throughout the warm afternoon.',
  short: 'The cat slept on the sunny east bench.',
  warm: 'Curled in golden afternoon light, our librarian cat kept quiet watch by the shelves.',
};

/**
 * KokonutAiInlineEdit — inline prose card with quick AI rewrite pills
 * and one-click reset back to original phrasing.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiInlineEdit({ className = '' }) {
  const [mode, setMode] = useState('base');

  return (
    <div className={`w-full max-w-[350px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <p className="min-h-[60px] text-[13px] leading-relaxed text-[var(--text-primary)]">
        {VERSIONS[mode]}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[var(--border)] pt-3">
        {[
          { id: 'short', label: 'Shorter' },
          { id: 'warm', label: 'Warmer' },
        ].map((opt) => (
          <button
            key={opt.id}
            type="button"
            aria-pressed={mode === opt.id}
            onClick={() => setMode(opt.id)}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-[11.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              mode === opt.id ? 'bg-[var(--component-accent-fill,#0071eb)] text-white' : 'bg-[var(--sunken)] text-[var(--text-primary)] hover:bg-[var(--border)]'
            }`}
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            {opt.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setMode('base')}
          className="ml-auto inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-[var(--text-secondary)] hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Original
        </button>
      </div>
    </div>
  );
}
