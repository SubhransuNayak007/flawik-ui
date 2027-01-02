// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
const OPTS = [
  { id: 'mono', label: 'Monochrome', meta: 'Pure neutral greys' },
  { id: 'blue', label: 'Blue Accent', meta: 'Active states only' },
  { id: 'dark', label: 'Obsidian', meta: 'Low-glare studio' },
];
export function LwSmartRadioGroup() {
  const [val, setVal] = useState('blue');
  return (
    <div role="radiogroup" className="w-full max-w-[290px] space-y-2">
      {OPTS.map((o) => {
        const active = val === o.id;
        return (
          <button key={o.id} type="button" role="radio" aria-checked={active} onClick={() => setVal(o.id)}
            className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-colors ${active ? 'border-[var(--component-accent)] bg-[var(--surface)] shadow-sm' : 'border-[var(--border)] bg-[var(--sunken)]'}`}>
            <div>
              <p className="text-[12.5px] font-semibold text-[var(--text-primary)]">{o.label}</p>
              <p className="text-[11px] text-[var(--text-subtle)]">{o.meta}</p>
            </div>
            <span className={`h-4 w-4 rounded-full border-2 ${active ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)]' : 'border-[var(--border-strong)]'}`} />
          </button>
        );
      })}
    </div>
  );
}
export default LwSmartRadioGroup;
