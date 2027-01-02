import React, { useState } from 'react';
import { Check, Plus, X } from 'lucide-react';

const FACETS = {
  Category: ['Buttons', 'Cards', 'AI UI', 'Charts'],
  Theme: ['Light', 'Dark'],
};

export default function FacetedFilterBar() {
  const [selected, setSelected] = useState<string[]>(['Cards', 'Dark']);
  const [openKey, setOpenKey] = useState<keyof typeof FACETS | null>(null);

  const toggle = (val: string) => {
    setSelected((prev) => (prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val]));
  };

  return (
    <div className="w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="flex flex-wrap items-center gap-2">
        {(Object.keys(FACETS) as (keyof typeof FACETS)[]).map((key) => {
          const isOpen = openKey === key;
          const activeCount = FACETS[key].filter((v) => selected.includes(v)).length;
          return (
            <div key={key} className="relative">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenKey(isOpen ? null : key)}
                className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[var(--border-strong)] bg-[var(--elevated)] px-3 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] outline-none hover:border-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
              >
                <Plus className="h-3.5 w-3.5 text-[var(--text-subtle)]" aria-hidden="true" />
                <span>{key}</span>
                {activeCount > 0 && (
                  <span className="rounded-full bg-[var(--component-accent-fill,#0071eb)] px-1.5 py-0.5 text-[10px] leading-none text-white" style={{ fontVariantNumeric: 'tabular-nums' }}>
                    {activeCount}
                  </span>
                )}
              </button>

              {isOpen && (
                <div className="absolute left-0 top-full z-20 mt-2 w-40 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg">
                  {FACETS[key].map((opt) => {
                    const checked = selected.includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => toggle(opt)}
                        className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] outline-none hover:bg-[var(--sunken)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
                      >
                        <span>{opt}</span>
                        {checked && <Check className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {selected.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setSelected([]);
              setOpenKey(null);
            }}
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-semibold text-[var(--text-secondary)] outline-none hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </button>
        )}
      </div>

      <p className="mt-3 text-[12px] text-[var(--text-secondary)]">
        Active filters: <span className="font-semibold text-[var(--text-primary)]">{selected.length ? selected.join(', ') : 'None'}</span>
      </p>
    </div>
  );
}
