import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';

/**
 * GlassSelect — frosted liquid glass select dropdown with animated chevron,
 * spring popover list, and active checkmark.
 * Adapted from bilalgursen/liquid-glass & liquefy-ui (MIT).
 */
export default function GlassSelect({
  options = [],
  value,
  onChange,
  label = 'Choose',
  className = '',
}) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const current = options.find((o) => o.value === value) || options[0];

  return (
    <div className={`relative w-full max-w-[260px] ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((o) => !o)}
        className="flex h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]/75 px-4 text-[14px] font-semibold text-[var(--text-primary)] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_12px_28px_-16px_rgba(0,0,0,0.4)] transition-colors hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        <span className="truncate">{current?.label}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={reduceMotion ? false : { opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 flex flex-col gap-0.5 rounded-[20px] border border-[var(--border-strong)] bg-[var(--surface)]/95 p-1.5 backdrop-blur-xl shadow-[0_20px_44px_-18px_rgba(0,0,0,0.48)]"
          >
            {options.map((opt) => {
              const selected = opt.value === current?.value;
              return (
                <li key={opt.value} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange?.(opt.value);
                      setOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-[13.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
                      selected
                        ? 'bg-[var(--elevated)] font-semibold text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--elevated)]/60 hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {selected && <Check className="h-4 w-4 text-[var(--component-accent,#007aff)]" aria-hidden="true" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
