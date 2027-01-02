import React, { useState } from 'react';
import { MinusCircle, PlusCircle } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const DEFAULT_FAQ = [
  {
    id: 1,
    question: 'When are quiet reading hours?',
    answer: 'Every morning from 9:00 AM until noon while the library cats nap on the sunny shelves.',
  },
  {
    id: 2,
    question: 'How many books can I borrow at once?',
    answer: 'Members can check out up to five print editions and unlimited digital field notes.',
  },
  {
    id: 3,
    question: 'Are treats allowed in the reading room?',
    answer: 'Only sealed catnip packets for Miso and Soba at the front archive desk.',
  },
];

/**
 * AnimataFaq — conversational chat-bubble FAQ accordion with smooth reveal.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataFaq({ data = DEFAULT_FAQ }) {
  const [openId, setOpenId] = useState(null);
  const prefersReduced = useReducedMotion();

  return (
    <div className="mx-auto w-[min(640px,100%)] rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text-primary)] shadow-sm">
      <div className="mb-4 text-xs font-medium text-[var(--text-subtle)]">
        Reading Room Desk · Daily 9:00 AM
      </div>

      <div className="space-y-2.5">
        {data.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full cursor-pointer items-center justify-start gap-3 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
              >
                <div
                  className={cn(
                    'flex items-center rounded-lg border px-3.5 py-2 transition-colors',
                    isOpen
                      ? 'border-[var(--component-accent)] bg-[var(--elevated)]'
                      : 'border-[var(--border)] bg-[var(--sunken)] hover:bg-[var(--elevated)]',
                  )}
                >
                  <span className="text-sm font-semibold text-[var(--text-primary)]">
                    {item.question}
                  </span>
                </div>

                <span className="shrink-0 text-[var(--text-subtle)]">
                  {isOpen ? (
                    <MinusCircle
                      className="h-5 w-5 text-[var(--component-accent)]"
                      aria-hidden="true"
                    />
                  ) : (
                    <PlusCircle className="h-5 w-5" aria-hidden="true" />
                  )}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="ml-6 mt-2 md:ml-12"
                  >
                    <div className="relative max-w-sm rounded-lg bg-[var(--component-accent-fill)] px-4 py-2.5 text-sm text-[var(--text-inverse)]">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
