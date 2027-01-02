import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const QUOTES = [
  {
    text: 'Every component drops right in without pulling a second theme palette.',
    author: 'Mochi',
    role: 'Window Sill QA',
  },
  {
    text: 'Keeping copy short and focused makes motion timing easy to evaluate.',
    author: 'Nori',
    role: 'Contrast Auditor',
  },
  {
    text: 'Zero decorative gradients means dark mode reads just as crisply as light mode.',
    author: 'Biscuit',
    role: 'Hairline Inspector',
  },
];

export default function EditorialQuoteRail() {
  const [index, setIndex] = useState(0);
  const current = QUOTES[index];

  const move = (delta: number) => {
    setIndex((prev) => (prev + delta + QUOTES.length) % QUOTES.length);
  };

  return (
    <div className="w-full max-w-lg rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="min-h-[96px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.blockquote
            key={index}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.18 }}
          >
            <p className="text-[18px] font-semibold leading-snug tracking-[-0.02em] text-[var(--text-primary)]">
              “{current.text}”
            </p>
            <footer className="mt-4 text-[12px] text-[var(--text-secondary)]">
              <strong className="font-semibold text-[var(--text-primary)]">{current.author}</strong> — {current.role}
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
        <div className="flex gap-1.5">
          {QUOTES.map((q, i) => (
            <button
              key={q.author}
              type="button"
              aria-label={`Read note from ${q.author}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                i === index ? 'w-6 bg-[var(--component-accent,#007aff)]' : 'w-2 bg-[var(--border-strong)]'
              }`}
            />
          ))}
        </div>

        <div className="flex gap-1.5">
          <button
            type="button"
            aria-label="Previous note"
            onClick={() => move(-1)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--elevated)] text-[var(--text-primary)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next note"
            onClick={() => move(1)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--elevated)] text-[var(--text-primary)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
