import React, { useState } from 'react';

const WORKLOADS = [
  { id: 'embed', label: 'Cat Embeddings', util: 84 },
  { id: 'rerank', label: 'Shelf Rerank', util: 62 },
  { id: 'ocr', label: 'Index OCR', util: 45 },
];

/**
 * CultFluidAiWorkloads — elastic compute workload meter in monochrome + blue.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultFluidAiWorkloads({ className = '' }) {
  const [selected, setSelected] = useState('embed');

  return (
    <div
      className={`w-full max-w-[360px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}
    >
      <p className="text-[13px] font-semibold text-[var(--text-primary)]">Fluid Workloads</p>
      <div className="mt-3 space-y-2.5">
        {WORKLOADS.map((w) => {
          const isHot = w.id === selected;
          return (
            <button
              key={w.id}
              type="button"
              aria-pressed={isHot}
              onClick={() => setSelected(w.id)}
              className="block w-full text-left focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)] rounded-lg"
            >
              <div className="flex items-center justify-between text-[12px]">
                <span className={isHot ? 'font-semibold text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}>
                  {w.label}
                </span>
                <span className="font-mono text-[11px] text-[var(--text-subtle)] tabular-nums">
                  {w.util}%
                </span>
              </div>
              <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[var(--sunken)]">
                <div
                  className={`h-full rounded-full transition-colors ${
                    isHot ? 'bg-[var(--component-accent,#007AFF)]' : 'bg-[var(--border-strong)]'
                  }`}
                  style={{ width: `${w.util}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
