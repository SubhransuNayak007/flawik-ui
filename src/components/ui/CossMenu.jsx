import React, { useState } from 'react';
import { MoreHorizontal } from 'lucide-react';

/**
 * CossMenu — clean dropdown menu button toggled with monochrome keyboard-friendly rows.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossMenu() {
  const [open, setOpen] = useState(true);
  const [picked, setPicked] = useState('');
  return (
    <div className="relative flex flex-col items-center">
      <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-[13px] font-semibold text-[var(--text-primary)] shadow-xs">
        Actions <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
      </button>
      {open && (
        <div className="mt-1.5 w-40 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg">
          {['Rename', 'Pin item', 'Delete'].map((item) => (
            <button key={item} type="button" onClick={() => { setPicked(item); setOpen(false); }} className="block w-full rounded-lg px-3 py-1.5 text-left text-[12px] text-[var(--text-primary)] hover:bg-[var(--sunken)]">
              {item}
            </button>
          ))}
        </div>
      )}
      {picked && <p className="mt-2 text-[11px] text-[var(--component-accent)]">Ran {picked}</p>}
    </div>
  );
}
