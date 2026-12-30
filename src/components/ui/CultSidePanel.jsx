import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PanelRight, X } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * CultSidePanel — collapsible slide-in inspector panel gliding cleanly
 * inside a bordered stage frame.
 * Inspired by nolly-studio/cult-ui (MIT).
 */
export default function CultSidePanel({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(true);

  return (
    <div className={`relative flex h-[220px] w-full max-w-[440px] overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--elevated)] shadow-xl ${className}`}>
      <div className="flex flex-1 flex-col justify-between p-4">
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-semibold text-[var(--text-primary)]">Canvas stage</span>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className={`inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] ${FOCUS}`}
          >
            <PanelRight className="h-3.5 w-3.5 text-[var(--component-accent)]" />
            {open ? 'Hide' : 'Inspect'}
          </button>
        </div>
        <div className="rounded-2xl border border-dashed border-[var(--border-strong)] py-10 text-center text-[12px] text-[var(--text-secondary)]">
          Main workspace area
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.aside
            initial={reduceMotion ? { opacity: 0 } : { x: 180, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { x: 180, opacity: 0, transition: { duration: 0.16 } }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className="w-[168px] shrink-0 border-l border-[var(--border)] bg-[var(--surface)] p-3.5"
          >
            <div className="flex items-center justify-between pb-2.5">
              <span className="text-[12px] font-semibold text-[var(--text-primary)]">Inspector</span>
              <button type="button" aria-label="Close inspector" onClick={() => setOpen(false)} className={`text-[var(--text-subtle)] ${FOCUS}`}>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="space-y-2 text-[11px]">
              <div className="rounded-lg bg-[var(--sunken)] px-2.5 py-1.5 font-mono text-[var(--text-primary)]">Radius: 24px</div>
              <div className="rounded-lg bg-[var(--sunken)] px-2.5 py-1.5 font-mono text-[var(--text-primary)]">Accent: #007AFF</div>
              <div className="rounded-lg bg-[var(--sunken)] px-2.5 py-1.5 font-mono text-[var(--text-primary)]">Scale: 100%</div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
