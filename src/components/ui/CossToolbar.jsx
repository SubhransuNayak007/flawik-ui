import React, { useState } from 'react';
import { Bold, Italic, Underline, AlignLeft, AlignCenter } from 'lucide-react';

/**
 * CossToolbar — compact rich-editor action strip toggling active formatting pills.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossToolbar() {
  const [active, setActive] = useState(['bold', 'left']);
  const toggle = (k) => setActive((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));

  return (
    <div role="toolbar" aria-label="Formatting" className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-xs">
      {[
        { k: 'bold', Icon: Bold, l: 'Bold' },
        { k: 'italic', Icon: Italic, l: 'Italic' },
        { k: 'under', Icon: Underline, l: 'Underline' },
        { k: 'left', Icon: AlignLeft, l: 'Align left' },
        { k: 'center', Icon: AlignCenter, l: 'Align center' },
      ].map(({ k, Icon, l }) => {
        const on = active.includes(k);
        return (
          <button key={k} type="button" aria-label={l} aria-pressed={on} onClick={() => toggle(k)} className={`flex h-8 w-8 items-center justify-center rounded-lg ${on ? 'bg-[var(--component-accent-fill)] text-white' : 'text-[var(--text-secondary)] hover:bg-[var(--sunken)]'}`}>
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
