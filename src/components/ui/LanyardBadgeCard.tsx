import React from 'react';
import { motion } from 'framer-motion';
import { Cat } from 'lucide-react';

export default function LanyardBadgeCard() {
  return (
    <div className="relative flex h-72 w-full max-w-sm flex-col items-center overflow-hidden pt-0">
      <div className="h-14 w-3 rounded-b-sm bg-[var(--neutral-800,#262626)] dark:bg-[var(--neutral-200,#e5e5e5)]" aria-hidden="true" />
      <motion.div
        drag
        dragConstraints={{ left: -48, right: 48, top: 0, bottom: 28 }}
        dragElastic={0.45}
        whileDrag={{ rotate: -6, scale: 1.03 }}
        transition={{ type: 'spring', stiffness: 280, damping: 16 }}
        className="relative flex w-48 cursor-grab flex-col justify-between rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 shadow-xl active:cursor-grabbing"
      >
        <div className="mx-auto -mt-2 mb-3 h-2 w-10 rounded-full bg-[var(--sunken)] ring-1 ring-[var(--border)]" />
        <div className="flex items-center justify-between">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent)] text-[var(--accent-contrast)]">
            <Cat className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-[11px] font-semibold text-[var(--component-accent,#007aff)]" style={{ fontVariantNumeric: 'tabular-nums' }}>
            PASS 01
          </span>
        </div>

        <div className="mt-6">
          <h4 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">Mochi</h4>
          <p className="text-[12px] text-[var(--text-secondary)]">Lead Window Inspector</p>
        </div>
      </motion.div>
      <p className="mt-auto pb-1 text-[11px] text-[var(--text-subtle)]">
        Grab and pull the badge to swing it on spring return.
      </p>
    </div>
  );
}
