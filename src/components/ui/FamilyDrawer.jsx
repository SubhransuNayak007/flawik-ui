import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ChevronRight } from 'lucide-react';

/**
 * FamilyDrawer — crisp multi-view sheet widget stepping cleanly between nested menus.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function FamilyDrawer({ className = '' }) {
  const [view, setView] = useState('root');
  const reduceMotion = useReducedMotion();

  return (
    <div className={`w-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-lg ${className}`}>
      <AnimatePresence mode="wait">
        {view === 'root' ? (
          <motion.div
            key="root"
            initial={reduceMotion ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
            transition={{ duration: 0.18 }}
          >
            <p className="mb-3 text-[15px] font-semibold text-[var(--text-primary)]">Cat settings</p>
            <div className="space-y-1.5">
              {[
                { id: 'naps', label: 'Nap schedule', desc: 'Three daily cycles' },
                { id: 'treats', label: 'Treat reminders', desc: 'Salmon at 16:00' },
              ].map((row) => (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => setView(row.id)}
                  className="flex w-full items-center justify-between rounded-2xl bg-[var(--sunken)] px-3.5 py-3 text-left hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
                >
                  <div>
                    <p className="text-[13px] font-semibold text-[var(--text-primary)]">{row.label}</p>
                    <p className="text-[11px] text-[var(--text-secondary)]">{row.desc}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={view}
            initial={reduceMotion ? false : { opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 12 }}
            transition={{ duration: 0.18 }}
          >
            <button
              type="button"
              onClick={() => setView('root')}
              className="mb-3 inline-flex items-center gap-1 text-[12px] font-semibold text-[var(--component-accent)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back
            </button>
            <p className="text-[15px] font-semibold text-[var(--text-primary)]">
              {view === 'naps' ? 'Nap schedule' : 'Treat reminders'}
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
              {view === 'naps'
                ? 'Morning sill at 08:30, afternoon sofa at 13:00, and evening rug curl at 20:00.'
                : 'One salmon bite after brushing, plus an optional bedtime crunch.'}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
