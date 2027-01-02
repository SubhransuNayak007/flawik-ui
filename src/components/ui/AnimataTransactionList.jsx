import React, { useState } from 'react';
import { ArrowRight, BookOpen, Cat, CreditCard, LampDesk, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const DEFAULT_TRANSACTIONS = [
  {
    id: 'CAT-104',
    name: 'Feline Atlas',
    type: 'Hardcover Edition',
    amount: 28.0,
    date: 'Oct 14, 2026',
    time: '09:15 AM',
    icon: <Cat aria-hidden="true" />,
    paymentMethod: 'Library Card',
    cardLastFour: '4021',
  },
  {
    id: 'LIB-208',
    name: 'Quiet Reading Lamp',
    type: 'Desk Fixture',
    amount: 64.5,
    date: 'Oct 12, 2026',
    time: '02:40 PM',
    icon: <LampDesk aria-hidden="true" />,
    paymentMethod: 'Library Card',
    cardLastFour: '4021',
  },
  {
    id: 'ARC-319',
    name: 'Archival Folios',
    type: 'Catalog Bundle',
    amount: 19.25,
    date: 'Oct 09, 2026',
    time: '11:05 AM',
    icon: <BookOpen aria-hidden="true" />,
    paymentMethod: 'Library Card',
    cardLastFour: '8812',
  },
];

/**
 * AnimataTransactionList — shared-element list that morphs a selected row into a receipt view.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataTransactionList({ transactions = DEFAULT_TRANSACTIONS }) {
  const [selectedId, setSelectedId] = useState(null);
  const prefersReduced = useReducedMotion();
  const selected = transactions.find((t) => t.id === selectedId) ?? null;

  const spring = prefersReduced
    ? { duration: 0.1 }
    : { type: 'spring', stiffness: 350, damping: 30 };

  return (
    <div className="mx-auto max-w-md">
      <motion.div
        layout={!prefersReduced}
        className="w-[300px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shadow-sm"
        transition={spring}
      >
        <AnimatePresence mode="popLayout">
          {!selected ? (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <div className="flex flex-col gap-0.5 p-2">
                <h2 className="px-3 pb-1 pt-2 text-lg font-semibold leading-tight">
                  Archive Ledger
                </h2>
                {transactions.map((transaction) => (
                  <motion.button
                    type="button"
                    key={transaction.id}
                    layoutId={prefersReduced ? undefined : `card-${transaction.id}`}
                    className="group/row flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
                    onClick={() => setSelectedId(transaction.id)}
                    transition={spring}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <motion.div
                        layoutId={prefersReduced ? undefined : `icon-${transaction.id}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--component-accent-fill)] text-[var(--text-inverse)] [&_svg]:h-4 [&_svg]:w-4"
                        transition={spring}
                      >
                        {transaction.icon}
                      </motion.div>
                      <div className="min-w-0 text-left">
                        <motion.p
                          layoutId={prefersReduced ? undefined : `name-${transaction.id}`}
                          className="truncate text-sm font-semibold leading-tight"
                          transition={spring}
                        >
                          {transaction.name}
                        </motion.p>
                        <motion.p
                          layoutId={prefersReduced ? undefined : `type-${transaction.id}`}
                          className="truncate text-xs leading-tight text-[var(--text-secondary)]"
                          transition={spring}
                        >
                          {transaction.type}
                        </motion.p>
                      </div>
                    </div>
                    <motion.p
                      layoutId={prefersReduced ? undefined : `amount-${transaction.id}`}
                      className="shrink-0 text-sm font-semibold tabular-nums"
                      transition={spring}
                    >
                      ${Math.abs(transaction.amount).toFixed(2)}
                    </motion.p>
                  </motion.button>
                ))}
                <button
                  type="button"
                  className="mt-1 flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[var(--sunken)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--border)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
                >
                  All Entries
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <motion.div
                  layoutId={prefersReduced ? undefined : `card-${selected.id}`}
                  className="flex items-center gap-3"
                  transition={spring}
                >
                  <motion.div
                    layoutId={prefersReduced ? undefined : `icon-${selected.id}`}
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--component-accent-fill)] text-[var(--text-inverse)] [&_svg]:h-5 [&_svg]:w-5"
                    transition={spring}
                  >
                    {selected.icon}
                  </motion.div>
                </motion.div>
                <button
                  type="button"
                  aria-label="Close details"
                  onClick={() => setSelectedId(null)}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[var(--sunken)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-start justify-between border-b border-dashed border-[var(--border)] pb-4">
                <div className="space-y-0.5">
                  <motion.p
                    layoutId={prefersReduced ? undefined : `name-${selected.id}`}
                    className="text-base font-semibold leading-tight"
                    transition={spring}
                  >
                    {selected.name}
                  </motion.p>
                  <motion.p
                    layoutId={prefersReduced ? undefined : `type-${selected.id}`}
                    className="text-xs text-[var(--text-secondary)]"
                    transition={spring}
                  >
                    {selected.type}
                  </motion.p>
                </div>
                <motion.p
                  layoutId={prefersReduced ? undefined : `amount-${selected.id}`}
                  className="text-xl font-semibold leading-tight tabular-nums"
                  transition={spring}
                >
                  ${Math.abs(selected.amount).toFixed(2)}
                </motion.p>
              </div>

              <motion.div
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: prefersReduced ? 0 : 0.1, duration: 0.25 }}
                className="space-y-3"
              >
                <div className="mt-4 space-y-1 text-xs tabular-nums text-[var(--text-secondary)]">
                  <p>#{selected.id}</p>
                  <p>{selected.date}</p>
                  <p>{selected.time}</p>
                </div>
                <div className="border-t border-dashed border-[var(--border)] pt-3 text-xs text-[var(--text-secondary)]">
                  <p className="font-semibold text-[var(--text-primary)]">
                    Settled via {selected.paymentMethod}
                  </p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <CreditCard className="h-4 w-4" aria-hidden="true" />
                    <p className="tabular-nums">XXXX {selected.cardLastFour}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
