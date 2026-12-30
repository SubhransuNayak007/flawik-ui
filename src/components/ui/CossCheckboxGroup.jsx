import React, { useState } from 'react';
import { Check } from 'lucide-react';

const ITEMS = ['Sunlit sill', 'Warm blanket', 'Cardboard box'];

/**
 * CossCheckboxGroup — accessible multi-select checkbox fieldset using blue checks.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossCheckboxGroup() {
  const [checked, setChecked] = useState(['Sunlit sill']);
  const toggle = (x) => setChecked((p) => (p.includes(x) ? p.filter((i) => i !== x) : [...p, x]));

  return (
    <fieldset className="w-full max-w-[260px] space-y-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <legend className="px-1 text-[12px] font-semibold text-[var(--text-secondary)]">Favorite spots</legend>
      {ITEMS.map((item) => {
        const on = checked.includes(item);
        return (
          <button key={item} type="button" role="checkbox" aria-checked={on} onClick={() => toggle(item)} className="flex w-full items-center gap-2.5 text-left text-[13px] font-medium text-[var(--text-primary)]">
            <span className={`flex h-4 w-4 items-center justify-center rounded border ${on ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)] text-white' : 'border-[var(--border-strong)] bg-[var(--sunken)]'}`}>
              {on && <Check className="h-3 w-3" aria-hidden="true" />}
            </span>
            {item}
          </button>
        );
      })}
    </fieldset>
  );
}
