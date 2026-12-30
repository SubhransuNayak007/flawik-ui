import React, { useState } from 'react';

const OPTS = ['Miso', 'Nori', 'Oat', 'Clover', 'Pebble', 'Biscuit'];

/**
 * CossAutocomplete — inline text input revealing live filtered autocomplete options.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossAutocomplete() {
  const [val, setVal] = useState('');
  const [open, setOpen] = useState(false);
  const hits = OPTS.filter((o) => o.toLowerCase().includes(val.toLowerCase()));

  return (
    <div className="relative w-full max-w-[260px]">
      <input
        type="text"
        value={val}
        onFocus={() => setOpen(true)}
        onBlur={() => window.setTimeout(() => setOpen(false), 120)}
        onChange={(e) => { setVal(e.target.value); setOpen(true); }}
        placeholder="Autocomplete cat name..."
        className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-[13px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-subtle)] focus:border-[var(--component-accent)]"
      />
      {open && hits.length > 0 && (
        <div className="mt-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg">
          {hits.map((h) => (
            <button key={h} type="button" onClick={() => { setVal(h); setOpen(false); }} className="block w-full rounded-lg px-3 py-1.5 text-left text-[13px] text-[var(--text-primary)] hover:bg-[var(--sunken)]">
              {h}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
