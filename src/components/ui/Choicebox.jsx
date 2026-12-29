import React, { useState } from 'react';
import { Check } from 'lucide-react';

/**
 * Choicebox — card-style radio option selector with clear blue selection
 * state. Adapted from shadcnblocks/kibo (MIT).
 */
export default function Choicebox({ options = [], className = '' }) {
  const [selected, setSelected] = useState(options[0]?.id);
  return (
    <div role="radiogroup" className={`flex w-full max-w-[400px] flex-col gap-2.5 ${className}`}>
      {options.map((opt) => {
        const active = selected === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setSelected(opt.id)}
            className={`flex w-full cursor-pointer items-start justify-between gap-3 rounded-[20px] border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
              active
                ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent,#007aff)]/10'
                : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]'
            }`}
          >
            <div>
              <p className="text-[14px] font-semibold text-[var(--text-primary)]">{opt.title}</p>
              <p className="mt-0.5 text-[12.5px] text-[var(--text-secondary)]">{opt.desc}</p>
            </div>
            <span
              className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border ${
                active ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] text-white' : 'border-[var(--border-strong)]'
              }`}
            >
              {active && <Check className="h-3 w-3" />}
            </span>
          </button>
        );
      })}
    </div>
  );
}
