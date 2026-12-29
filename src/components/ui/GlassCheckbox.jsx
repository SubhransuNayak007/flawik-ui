import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * GlassCheckbox — frosted glass checkbox supporting checked and indeterminate
 * states with a drawn SVG checkmark.
 * Adapted from bilalgursen/liquid-glass & liquefy-ui (MIT).
 */
export default function GlassCheckbox({
  checked = false,
  indeterminate = false,
  onChange,
  label,
  description,
  className = '',
}) {
  const reduceMotion = useReducedMotion();
  const active = checked || indeterminate;

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={indeterminate ? 'mixed' : checked}
      onClick={() => onChange?.(!checked)}
      className={`group flex w-full cursor-pointer items-start gap-3 rounded-2xl p-2 text-left transition-colors hover:bg-[var(--elevated)]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${className}`}
    >
      <span
        className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-[8px] border transition-colors backdrop-blur-xl ${
          active
            ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]'
            : 'border-[var(--border-strong)] bg-[var(--surface)]/70 shadow-[inset_0_1px_3px_rgba(0,0,0,0.12)]'
        }`}
      >
        <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
          {indeterminate ? (
            <motion.line
              x1="3.5"
              y1="8"
              x2="12.5"
              y2="8"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={reduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.18 }}
            />
          ) : (
            <motion.path
              d="M3.2 8.4L6.4 11.6L12.8 4.8"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={false}
              animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            />
          )}
        </svg>
      </span>
      <span className="min-w-0 flex-1">
        {label && (
          <span className={`block text-[14px] font-semibold transition-colors ${checked ? 'text-[var(--text-subtle)] line-through' : 'text-[var(--text-primary)]'}`}>
            {label}
          </span>
        )}
        {description && (
          <span className="mt-0.5 block text-[12.5px] text-[var(--text-secondary)]">
            {description}
          </span>
        )}
      </span>
    </button>
  );
}
