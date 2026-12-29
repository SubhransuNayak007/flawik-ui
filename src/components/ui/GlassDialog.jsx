import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * GlassDialog — centered liquid glass modal dialog with blurred scrim,
 * spring scale transition, and Escape key dismissal.
 * Adapted from bilalgursen/liquid-glass & liquefy-ui (MIT).
 */
export default function GlassDialog({ open, onClose, title, description, children }) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/45 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 8 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="relative z-10 w-full max-w-[420px] rounded-[28px] border border-[var(--border-strong)] bg-[var(--surface)]/85 p-6 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_28px_64px_-22px_rgba(0,0,0,0.55)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute right-4 top-4 grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-[var(--border)] bg-[var(--elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              <X className="h-4 w-4" />
            </button>
            {title && (
              <h2 className="pr-10 text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-1.5 text-[14px] leading-[1.55] text-[var(--text-secondary)]">
                {description}
              </p>
            )}
            {children && <div className="mt-5">{children}</div>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
