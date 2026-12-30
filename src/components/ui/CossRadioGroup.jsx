import React, { useState } from 'react';

const CHOICES = ['Morning sill', 'Afternoon sofa', 'Night rug'];

/**
 * CossRadioGroup — accessible monochrome radio group highlighting the chosen ring in blue.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossRadioGroup() {
  const [val, setVal] = useState(CHOICES[0]);
  return (
    <div role="radiogroup" aria-label="Nap zone" className="w-full max-w-[260px] space-y-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      {CHOICES.map((c) => {
        const active = val === c;
        return (
          <button key={c} type="button" role="radio" aria-checked={active} onClick={() => setVal(c)} className="flex w-full items-center gap-2.5 text-left text-[13px] font-medium text-[var(--text-primary)]">
            <span className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${active ? 'border-[var(--component-accent)]' : 'border-[var(--border-strong)]'}`}>
              {active && <span className="h-2 w-2 rounded-full bg-[var(--component-accent)]" />}
            </span>
            {c}
          </button>
        );
      })}
    </div>
  );
}
