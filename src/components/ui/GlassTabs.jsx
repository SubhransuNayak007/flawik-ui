import React, { useId } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * GlassTabs — frosted glass tabs with an optical sliding active pill and
 * smooth panel cross-fade.
 * Adapted from bilalgursen/liquid-glass & liquefy-ui (MIT).
 */
export default function GlassTabs({ tabs = [], activeId, onChange, className = '' }) {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const current = tabs.find((t) => t.id === activeId) || tabs[0];

  return (
    <div className={`flex w-full max-w-[420px] flex-col gap-3 ${className}`}>
      <div
        role="tablist"
        className="flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/70 p-1 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_10px_24px_-14px_rgba(0,0,0,0.35)]"
      >
        {tabs.map((tab) => {
          const active = tab.id === current?.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange?.(tab.id)}
              className={`relative flex-1 cursor-pointer rounded-full px-3 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
                active ? 'text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId={`gtabs-pill-${id}`}
                  transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 440, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[var(--component-accent-fill,#0071eb)] shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="min-h-[96px] rounded-[22px] border border-[var(--border)] bg-[var(--surface)]/80 p-5 backdrop-blur-xl shadow-[0_12px_28px_-18px_rgba(0,0,0,0.28)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current?.id}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="text-[13.5px] leading-[1.55] text-[var(--text-secondary)]"
          >
            {current?.content}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
