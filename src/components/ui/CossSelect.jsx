import React, { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronsUpDown } from 'lucide-react';

/**
 * CossSelect — accessible custom listbox select with keyboard navigation and checkmark indicator.
 * Adapted from cosscom/ui (MIT).
 */
const DEFAULT_OPTIONS = [
  { value: 'tabby', label: 'Tabby' },
  { value: 'calico', label: 'Calico' },
  { value: 'tuxedo', label: 'Tuxedo' },
  { value: 'siamese', label: 'Siamese' },
  { value: 'tortie', label: 'Tortoiseshell' },
];

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]';

export default function CossSelect({
  label = 'Coat pattern',
  placeholder = 'Select a coat',
  options = DEFAULT_OPTIONS,
  defaultValue = 'tabby',
  onValueChange,
}) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(defaultValue);
  const [highlighted, setHighlighted] = useState(
    Math.max(0, options.findIndex((opt) => opt.value === defaultValue))
  );
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const labelId = useId();
  const listboxId = useId();

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const commit = (option) => {
    setValue(option.value);
    onValueChange?.(option.value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      if (open) {
        event.preventDefault();
        setOpen(false);
      }
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setHighlighted(Math.max(0, options.findIndex((opt) => opt.value === value)));
      } else {
        setHighlighted((prev) => (prev + 1) % options.length);
      }
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setHighlighted(Math.max(0, options.findIndex((opt) => opt.value === value)));
      } else {
        setHighlighted((prev) => (prev - 1 + options.length) % options.length);
      }
      return;
    }
    if ((event.key === 'Enter' || event.key === ' ') && open) {
      event.preventDefault();
      const target = options[highlighted];
      if (target) commit(target);
    }
  };

  return (
    <div ref={rootRef} className="relative flex w-full max-w-[240px] flex-col gap-1.5">
      {label && (
        <span
          id={labelId}
          data-slot="select-label"
          className="text-[13px] font-semibold text-[var(--text-primary)]"
        >
          {label}
        </span>
      )}
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        data-slot="select-trigger"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-labelledby={label ? labelId : undefined}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        className={`inline-flex h-9 w-full cursor-pointer select-none items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-left text-[13px] shadow-xs transition-[background-color,border-color] duration-150 hover:border-[var(--border-strong)] ${focusRing}`}
      >
        <span
          data-slot="select-value"
          className={`truncate ${selectedOption ? 'text-[var(--text-primary)]' : 'text-[var(--text-subtle)]'}`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronsUpDown
          className="h-4 w-4 shrink-0 text-[var(--text-subtle)]"
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          data-slot="select-list"
          aria-labelledby={label ? labelId : undefined}
          className="absolute top-full left-0 z-50 mt-1.5 max-h-60 w-full overflow-y-auto rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg"
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            const isHighlighted = index === highlighted;
            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                data-slot="select-item"
                data-highlighted={isHighlighted || undefined}
                onMouseEnter={() => setHighlighted(index)}
                onClick={() => commit(option)}
                className={`grid cursor-pointer grid-cols-[1rem_minmax(0,1fr)] items-center gap-2 rounded-md px-2 py-1.5 text-[13px] transition-[background-color,color] duration-100 ${
                  isHighlighted
                    ? 'bg-[var(--sunken)] text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                <span className="col-start-1 flex items-center justify-center">
                  {isSelected && (
                    <Check
                      className="h-3.5 w-3.5 text-[var(--component-accent,#007AFF)]"
                      aria-hidden="true"
                    />
                  )}
                </span>
                <span className="col-start-2 truncate font-normal text-[var(--text-primary)]">
                  {option.label}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
