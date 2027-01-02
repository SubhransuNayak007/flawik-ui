import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, GitBranch } from 'lucide-react';

const BRANCHES = [
  {
    label: 'Branch 1',
    note: 'Concise summary',
    response: 'Use a hairline neutral border, keep the action blue, and drop decorative glows so the card stays sharp in both themes.',
  },
  {
    label: 'Branch 2',
    note: 'Spring physics',
    response: 'Pair stiffness 420 with damping 32 so switches settle quickly without floaty bounce or distracting overshoot.',
  },
  {
    label: 'Branch 3',
    note: 'Cat edition',
    response: 'Mochi reviewed all three drafts and chose the quietest layout beside the sunny window sill.',
  },
];

export default function BranchThreadSwitch() {
  const [index, setIndex] = useState(0);
  const current = BRANCHES[index];

  const move = (delta: number) => {
    setIndex((prev) => (prev + delta + BRANCHES.length) % BRANCHES.length);
  };

  return (
    <div className="w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--component-accent,#007aff)]">
          <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
          {current.note}
        </span>

        <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--elevated)] px-1.5 py-0.5">
          <button
            type="button"
            aria-label="Previous branch"
            onClick={() => move(-1)}
            className="rounded-full p-1 text-[var(--text-secondary)] outline-none hover:bg-[var(--surface)] hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="min-w-[34px] text-center text-[11px] font-semibold text-[var(--text-primary)]" style={{ fontVariantNumeric: 'tabular-nums' }}>
            {index + 1} / {BRANCHES.length}
          </span>
          <button
            type="button"
            aria-label="Next branch"
            onClick={() => move(1)}
            className="rounded-full p-1 text-[var(--text-secondary)] outline-none hover:bg-[var(--surface)] hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.16 }}
          className="text-[14px] leading-relaxed text-[var(--text-primary)]"
        >
          {current.response}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
