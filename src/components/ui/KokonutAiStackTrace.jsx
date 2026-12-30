import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FRAMES = [
  { fn: 'renderLensPass', file: 'engine.ts:412', note: 'Uniform texture bound cleanly before draw call.' },
  { fn: 'measureAnchorRect', file: 'glass-popup.tsx:188', note: 'Anchor rect measured at 180×48px.' },
  { fn: 'mountShowcase', file: 'GlassButtonShowcase.jsx:6', note: 'Component mounted inside neutral preview stage.' },
];

/**
 * KokonutAiStackTrace — expandable runtime stack frame inspector with
 * highlighted active call frame details.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiStackTrace({ className = '' }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className={`w-full max-w-[350px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}>
      <div className="border-b border-[var(--border)] bg-[var(--sunken)] px-4 py-2.5">
        <p className="font-mono text-[11.5px] font-semibold text-[var(--text-primary)]">Trace: GlassPopup layout pass</p>
      </div>
      <div className="divide-y divide-[var(--border)]">
        {FRAMES.map((frame, i) => {
          const isOpen = openIdx === i;
          return (
            <div key={frame.fn}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? -1 : i)}
                className="flex w-full cursor-pointer items-center justify-between gap-2 px-4 py-2.5 text-left hover:bg-[var(--sunken)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
              >
                <span className="truncate font-mono text-[12px] font-semibold text-[var(--text-primary)]">
                  {frame.fn}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[var(--text-subtle)]">
                  {frame.file}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </span>
              </button>
              {isOpen && (
                <p className="bg-[var(--sunken)] px-4 py-2 text-[11.5px] text-[var(--text-secondary)]">
                  {frame.note}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
