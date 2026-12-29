import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Bell, Cat, Check } from 'lucide-react';

/**
 * DynamicIsland — morphing pill status indicator that expands cleanly between
 * compact, activity, and alert states. Adapted from nolly-studio/cult-ui (MIT).
 */
const STATES = [
  { id: 'idle', label: 'Idle' },
  { id: 'nap', label: 'Nap mode' },
  { id: 'treat', label: 'Treat alert' },
];

export default function DynamicIsland() {
  const [mode, setMode] = useState('idle');
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex flex-col items-center gap-6">
      <motion.div
        layout
        transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
        className="flex items-center justify-center rounded-[28px] border border-white/10 bg-[#0A0A0A] px-4 py-2.5 text-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.55)]"
      >
        <AnimatePresence mode="wait" initial={false}>
          {mode === 'idle' && (
            <motion.div
              key="idle"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3 px-2"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--component-accent,#4da3ff)]" />
              <span className="text-[12.5px] font-semibold">Quiet library</span>
            </motion.div>
          )}
          {mode === 'nap' && (
            <motion.div
              key="nap"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex min-w-[230px] items-center justify-between gap-4 px-2 py-1"
            >
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10">
                  <Cat className="h-4 w-4 text-[var(--component-accent,#4da3ff)]" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold">Miso napping</p>
                  <p className="text-[11px] text-neutral-400">East windowsill</p>
                </div>
              </div>
              <span className="font-mono text-[12px] tabular-nums text-neutral-300">42m</span>
            </motion.div>
          )}
          {mode === 'treat' && (
            <motion.div
              key="treat"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex min-w-[260px] flex-col gap-3 px-2 py-2"
            >
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--component-accent-fill,#0071eb)]">
                  <Bell className="h-4 w-4 text-white" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold">Dinner check</p>
                  <p className="text-[11px] text-neutral-400">Salmon bowl is ready</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMode('idle')}
                className="inline-flex h-8 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-white text-[12px] font-semibold text-black hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
              >
                <Check className="h-3.5 w-3.5" />
                Mark fed
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="flex items-center gap-1.5">
        {STATES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setMode(s.id)}
            aria-pressed={mode === s.id}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
              mode === s.id
                ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] text-white'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
