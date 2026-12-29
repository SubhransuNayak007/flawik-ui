import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * GlassSegmented — liquid glass segmented control with a spring-gliding
 * translucent thumb capsule.
 * Adapted from liquefy-ui (MIT).
 */
export default function GlassSegmented({ options = [], value, onChange, className = '' }) {
  const id = useId();
  const reduceMotion = useReducedMotion();

  return (
    <div
      role="tablist"
      className={`inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--sunken)]/85 p-1 backdrop-blur-xl shadow-[inset_0_2px_6px_rgba(0,0,0,0.14)] ${className}`}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange?.(opt.value)}
            className={`relative cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
              active ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`gseg-thumb-${id}`}
                transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 460, damping: 34 }}
                className="absolute inset-0 rounded-full border border-[var(--border)] bg-[var(--surface)] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.5)]"
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
