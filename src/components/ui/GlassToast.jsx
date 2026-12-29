import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Bell, X } from 'lucide-react';

/**
 * GlassToast — stackable frosted liquid glass toast notification list with
 * spring entry/exit and manual dismissal.
 * Adapted from bilalgursen/liquid-glass & liquefy-ui (MIT).
 */
export default function GlassToast({ toasts = [], onDismiss, className = '' }) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex w-full max-w-[340px] flex-col gap-2.5 ${className}`}
    >
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 24, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="flex items-start gap-3 rounded-[22px] border border-[var(--border-strong)] bg-[var(--surface)]/85 px-4 py-3 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_16px_36px_-18px_rgba(0,0,0,0.45)]"
          >
            <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--component-accent-fill,#0071eb)] text-white">
              <Bell className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13.5px] font-semibold text-[var(--text-primary)]">{t.title}</p>
              {t.body && (
                <p className="mt-0.5 text-[12.5px] text-[var(--text-secondary)]">{t.body}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onDismiss?.(t.id)}
              aria-label={`Dismiss ${t.title}`}
              className="grid h-6 w-6 shrink-0 cursor-pointer place-items-center rounded-full text-[var(--text-subtle)] hover:bg-[var(--elevated)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
