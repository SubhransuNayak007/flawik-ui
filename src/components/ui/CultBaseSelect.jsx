import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronsUpDown } from 'lucide-react';

const DEFAULT_OPTIONS = [
  { value: 'siamese', label: 'Siamese' },
  { value: 'tabby', label: 'Silver Tabby' },
  { value: 'calico', label: 'Calico' },
  { value: 'shorthair', label: 'British Shorthair' },
];

/**
 * CultBaseSelect — accessible keyboard-navigable dropdown select in monochrome + blue.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultBaseSelect({
  options = DEFAULT_OPTIONS,
  value: controlledValue,
  defaultValue = 'tabby',
  placeholder = 'Select breed',
  onChange,
  className = '',
}) {
  const [open, setOpen] = useState(false);
  const [internal, setInternal] = useState(defaultValue);
  const rootRef = useRef(null);

  const selected = controlledValue !== undefined ? controlledValue : internal;
  const current = options.find((o) => o.value === selected);

  useEffect(() => {
    const onDoc = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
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

  const pick = (val) => {
    if (controlledValue === undefined) setInternal(val);
    if (onChange) onChange(val);
    setOpen(false);
  };

  return (
    <div ref={rootRef} className={`relative w-56 ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-full items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[13px] font-semibold text-[var(--text-primary)] shadow-xs transition-colors hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
      >
        <span className={current ? '' : 'text-[var(--text-subtle)]'}>
          {current ? current.label : placeholder}
        </span>
        <ChevronsUpDown size={14} aria-hidden="true" className="text-[var(--text-secondary)]" />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute z-30 mt-1.5 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg"
        >
          {options.map((opt) => {
            const active = opt.value === selected;
            return (
              <li key={opt.value} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => pick(opt.value)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-1.5 text-left text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                    active
                      ? 'bg-[var(--sunken)] font-semibold text-[var(--component-accent,#007AFF)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--elevated)]'
                  }`}
                >
                  <span>{opt.label}</span>
                  {active && <Check size={14} aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
