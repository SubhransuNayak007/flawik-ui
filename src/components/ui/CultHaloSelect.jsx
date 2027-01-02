import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

const DEFAULT_OPTIONS = [
  { value: 'quiet', label: 'Quiet Shelf' },
  { value: 'sunlit', label: 'Sunlit Window' },
  { value: 'garden', label: 'Courtyard Bench' },
];

/**
 * CultHaloSelect — halo-rimmed dropdown select with keyboard-friendly menu.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultHaloSelect({
  options = DEFAULT_OPTIONS,
  value: controlled,
  defaultValue = 'quiet',
  onChange,
  className = '',
}) {
  const [open, setOpen] = useState(false);
  const [internal, setInternal] = useState(defaultValue);
  const ref = useRef(null);

  const selected = controlled !== undefined ? controlled : internal;
  const active = options.find((o) => o.value === selected);

  useEffect(() => {
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const choose = (v) => {
    if (controlled === undefined) setInternal(v);
    if (onChange) onChange(v);
    setOpen(false);
  };

  return (
    <div ref={ref} className={`relative w-56 ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-full items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[13px] font-semibold text-[var(--text-primary)] shadow-[0_0_0_3px_color-mix(in_srgb,var(--component-accent,#007AFF)_10%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
      >
        <span>{active ? active.label : 'Choose spot'}</span>
        <ChevronDown size={14} aria-hidden="true" className="text-[var(--text-secondary)]" />
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute z-30 mt-1.5 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg"
        >
          {options.map((opt) => {
            const isSelected = opt.value === selected;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => choose(opt.value)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-1.5 text-left text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                    isSelected
                      ? 'bg-[var(--sunken)] font-semibold text-[var(--component-accent,#007AFF)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--elevated)]'
                  }`}
                >
                  <span>{opt.label}</span>
                  {isSelected && <Check size={14} aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
