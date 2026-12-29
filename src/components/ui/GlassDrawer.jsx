import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * GlassDrawer — slide-over liquid glass drawer panel with blurred backdrop
 * and Escape dismissal.
 * Adapted from liquefy-ui (MIT).
 */
export default function GlassDrawer({ open, onClose, title, side = 'right', children }) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const offset = side === 'left' ? '-100%' : '100%';
  const anchor = side === 'left' ? 'left-3' : 'right-3';

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/45 backdrop-blur-xs"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={reduceMotion ? false : { x: offset }}
            animate={{ x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { x: offset }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className={`absolute bottom-3 top-3 ${anchor} flex w-[min(340px,calc(100%-24px))] flex-col rounded-[28px] border border-[var(--border-strong)] bg-[var(--surface)]/88 p-6 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.42),0_28px_60px_-20px_rgba(0,0,0,0.55)]`}
          >
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border)]">
              <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">{title}</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-[var(--border)] bg-[var(--elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto pt-4">{children}</div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
