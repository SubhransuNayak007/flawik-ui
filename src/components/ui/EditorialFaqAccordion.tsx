import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';

const FAQS = [
  {
    q: 'Why does Flawik stick to monochrome plus one blue?',
    a: 'Keeping the chrome neutral lets spacing, contrast, and motion carry hierarchy while one blue accent calls attention to what actually matters.',
  },
  {
    q: 'Can I copy a single component without a heavy runtime?',
    a: 'Yes. Every component ships as a standalone TSX file with semantic CSS variables and minimal dependencies.',
  },
  {
    q: 'Why are the demo examples about cats?',
    a: 'Short, friendly cat and library examples keep previews clear and memorable without generic office or finance filler.',
  },
];

export default function EditorialFaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="w-full max-w-lg divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5">
      {FAQS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q} className="py-4">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              className="flex w-full items-center justify-between gap-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] rounded"
            >
              <span className="text-[14px] font-semibold text-[var(--text-primary)]">{item.q}</span>
              <Plus
                className={`h-4 w-4 shrink-0 text-[var(--component-accent,#007aff)] transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="mt-2.5 pr-6 text-[13px] leading-relaxed text-[var(--text-secondary)]"
                >
                  {item.a}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
