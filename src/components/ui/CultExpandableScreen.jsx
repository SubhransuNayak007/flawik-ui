import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]';

/**
 * CultExpandableScreen — compact card morphing smoothly into a full-surface
 * detail panel using Framer Motion shared spring choreography.
 * Inspired by nolly-studio/cult-ui (MIT).
 */
export default function CultExpandableScreen({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);

  return (
    <div className={`flex min-h-[250px] w-full max-w-[440px] items-center justify-center ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        {!open ? (
          <motion.button
            key="card"
            type="button"
            onClick={() => setOpen(true)}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, transition: { duration: 0.1 } }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            className={`group w-full max-w-[290px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 text-left shadow-lg transition-colors hover:border-[var(--component-accent)] ${FOCUS}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-[var(--component-accent)]">Sunbeam notes</span>
              <Maximize2 className="h-4 w-4 text-[var(--text-subtle)] transition-transform group-hover:scale-110 group-hover:text-[var(--component-accent)]" />
            </div>
            <h3 className="mt-2 text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              Quiet afternoon edition
            </h3>
            <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">
              Click to expand this specimen card into a focused reading view.
            </p>
          </motion.button>
        ) : (
          <motion.div
            key="expanded"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, transition: { duration: 0.12 } }}
            transition={{ type: 'spring', stiffness: 340, damping: 28 }}
            className="w-full rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[12px] font-semibold text-[var(--component-accent)]">Sunbeam notes</p>
                <h3 className="mt-0.5 text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  Quiet afternoon edition
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Collapse expanded card"
                className={`flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] ${FOCUS}`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-[var(--text-secondary)]">
              East windowsill warms up at 08:15, holds steady through noon, and shifts toward the reading rug by late afternoon. Every measurement stays monochrome with blue marking active focus.
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                { label: 'Light', val: '11:40' },
                { label: 'Shelf', val: 'Row 2' },
                { label: 'Quiet', val: '96%' },
              ].map((s) => (
                <div key={s.label} className="rounded-xl bg-[var(--sunken)] px-3 py-2">
                  <p className="font-mono text-[13px] font-semibold tabular-nums text-[var(--text-primary)]">{s.val}</p>
                  <p className="text-[10px] text-[var(--text-secondary)]">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
