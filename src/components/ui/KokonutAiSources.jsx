import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ChevronDown } from 'lucide-react';

const SOURCES = [
  { id: 1, title: 'Window Bench Guide', host: 'library.flawik', score: 98, excerpt: 'East-facing shelves hold steady morning light from 08:15 to 11:40.' },
  { id: 2, title: 'Quiet Purr Index', host: 'notes.flawik', score: 91, excerpt: 'Felt mats along aisle three lower pawstep echo during afternoon naps.' },
  { id: 3, title: 'Treat Pantry Log', host: 'archive.flawik', score: 84, excerpt: 'Salmon biscuits restocked every Tuesday beside the reading lamp.' },
];

/**
 * KokonutAiSources — collapsible citation drawer with scored source
 * cards and inline preview expansion.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiSources({ className = '' }) {
  const [open, setOpen] = useState(true);
  const [picked, setPicked] = useState(1);

  return (
    <div className={`w-full max-w-[340px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] rounded-lg"
      >
        <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--text-primary)]">
          <BookOpen className="h-4 w-4 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
          {SOURCES.length} verified sources
        </span>
        <ChevronDown className={`h-4 w-4 text-[var(--text-secondary)] transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="mt-3 space-y-2"
          >
            {SOURCES.map((s) => {
              const active = picked === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setPicked(s.id)}
                  className={`w-full cursor-pointer rounded-xl border p-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                    active ? 'border-[var(--component-accent,#007aff)] bg-[var(--sunken)]' : 'border-[var(--border)] hover:bg-[var(--sunken)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[12.5px] font-semibold text-[var(--text-primary)]">
                      [{s.id}] {s.title}
                    </span>
                    <span className="text-[11px] font-semibold tabular-nums text-[var(--component-accent,#007aff)]">
                      {s.score}%
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[var(--text-subtle)]">{s.host}</p>
                  {active && (
                    <p className="mt-1.5 text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                      {s.excerpt}
                    </p>
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
