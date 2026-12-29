import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * GlassRadio — frosted liquid glass radio group with spring-scaled inner lens.
 * Adapted from liquefy-ui (MIT).
 */
export default function GlassRadio({ options = [], value, onChange, label = 'Options', className = '' }) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={`flex w-full max-w-[340px] flex-col gap-1.5 rounded-[26px] border border-[var(--border-strong)] bg-[var(--surface)]/78 p-3 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.42),0_14px_32px_-18px_rgba(0,0,0,0.4)] ${className}`}
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange?.(opt.value)}
            className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
              selected ? 'bg-[var(--elevated)]' : 'hover:bg-[var(--elevated)]/60'
            }`}
          >
            <span
              className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-colors ${
                selected ? 'border-[var(--component-accent,#007aff)]' : 'border-[var(--border-strong)]'
              }`}
            >
              <motion.span
                initial={false}
                animate={{ scale: selected ? 1 : 0, opacity: selected ? 1 : 0 }}
                transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 520, damping: 28 }}
                className="h-2.5 w-2.5 rounded-full bg-[var(--component-accent,#007aff)]"
              />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13.5px] font-semibold text-[var(--text-primary)]">{opt.label}</span>
              {opt.note && <span className="block text-[12px] text-[var(--text-subtle)]">{opt.note}</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}
