import React, { useState } from 'react';
import { Check, Minus } from 'lucide-react';

const ROWS = [
  { feature: 'Pure neutral tokens', core: true, pro: true },
  { feature: 'Interactive spring recipes', core: true, pro: true },
  { feature: 'WebGL2 refraction lenses', core: false, pro: true },
  { feature: 'Custom cat theme notes', core: false, pro: true },
];

export default function FeatureCompareMatrix() {
  const [highlightPro, setHighlightPro] = useState(true);

  return (
    <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <div className="grid grid-cols-[1.6fr_0.7fr_0.7fr] items-center border-b border-[var(--border)] bg-[var(--elevated)] px-4 py-3 text-[12px] font-semibold">
        <span className="text-[var(--text-secondary)]">Capability</span>
        <span className="text-center text-[var(--text-primary)]">Core</span>
        <button
          type="button"
          onClick={() => setHighlightPro((v) => !v)}
          className={`mx-auto rounded-full px-2.5 py-0.5 text-center outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
            highlightPro
              ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
              : 'text-[var(--text-primary)]'
          }`}
        >
          Full
        </button>
      </div>

      <div className="divide-y divide-[var(--border)]">
        {ROWS.map((row) => (
          <div
            key={row.feature}
            className="grid grid-cols-[1.6fr_0.7fr_0.7fr] items-center px-4 py-3 text-[13px]"
          >
            <span className="font-semibold text-[var(--text-primary)]">{row.feature}</span>
            <span className="flex justify-center">
              {row.core ? (
                <Check className="h-4 w-4 text-[var(--text-primary)]" aria-label="Included" />
              ) : (
                <Minus className="h-4 w-4 text-[var(--text-subtle)]" aria-label="Not included" />
              )}
            </span>
            <span
              className={`flex justify-center rounded-lg py-1 ${
                highlightPro ? 'bg-[var(--component-accent,#007aff)]/10' : ''
              }`}
            >
              <Check className="h-4 w-4 text-[var(--component-accent,#007aff)]" aria-label="Included" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
