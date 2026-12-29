import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * GlassTabBar — iOS-style floating liquid glass bottom tab bar with spring
 * lens selection and crisp icon+label hierarchy.
 * Adapted from bilalgursen/liquid-glass & liquefy-ui (MIT).
 */
export default function GlassTabBar({ items = [], activeId, onChange, className = '' }) {
  const id = useId();
  const reduceMotion = useReducedMotion();

  return (
    <nav
      aria-label="Tab bar"
      className={`inline-flex items-center gap-1 rounded-[28px] border border-[var(--border-strong)] bg-[var(--surface)]/75 p-1.5 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_18px_40px_-18px_rgba(0,0,0,0.45)] ${className}`}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange?.(item.id)}
            aria-current={active ? 'page' : undefined}
            className={`relative flex min-w-[74px] cursor-pointer flex-col items-center gap-1 rounded-[22px] px-3 py-2 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
              active ? 'text-[var(--component-accent,#007aff)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`gtabbar-lens-${id}`}
                transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-[22px] border border-[var(--border)] bg-[var(--elevated)]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]"
              />
            )}
            <Icon className="relative z-10 h-5 w-5" aria-hidden="true" />
            <span className="relative z-10">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
